#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Apply descriptions, homepages and topics to SUB-Bzero's public repos.
#
# GitHub's REST API will not let an integration token change repo metadata
# (it returns 403 "Resource not accessible by integration"), so this needs a
# classic Personal Access Token with the `repo` scope.
#
#   1. Create one at https://github.com/settings/tokens/new?scopes=repo
#   2. Run:
#        GH_TOKEN=ghp_xxxxxxxx bash scripts/update-github-repos.sh
#
# Everything is idempotent — safe to re-run after editing the data below.
# ---------------------------------------------------------------------------
set -uo pipefail

if [ -z "${GH_TOKEN:-}" ]; then
  echo "GH_TOKEN is not set."
  echo "Create a token with the 'repo' scope: https://github.com/settings/tokens/new?scopes=repo"
  echo "Then: GH_TOKEN=ghp_xxx bash scripts/update-github-repos.sh"
  exit 1
fi

# Pre-flight: confirm the token may edit repository metadata at all.
probe=$(curl -sS -o /dev/null -w '%{http_code}' -X PATCH \
  "https://api.github.com/repos/SUB-Bzero/CodeByJay" \
  -H "Authorization: Bearer $GH_TOKEN" -H "Accept: application/vnd.github+json" \
  -H "Content-Type: application/json" -d '{}')
if [ "$probe" = "403" ]; then
  echo "This token can read but not write repository metadata (HTTP 403)."
  echo "That happens with GitHub App / integration tokens."
  echo "Use a classic PAT with the 'repo' scope instead:"
  echo "  https://github.com/settings/tokens/new?scopes=repo"
  exit 1
fi

OWNER="SUB-Bzero"
API="https://api.github.com"

call() { # method path json-payload
  local method="$1" path="$2" payload="${3:-}"
  if [ -n "$payload" ]; then
    curl -sS -X "$method" "$API$path" \
      -H "Authorization: Bearer $GH_TOKEN" \
      -H "Accept: application/vnd.github+json" \
      -H "X-GitHub-Api-Version: 2022-11-28" \
      -H "Content-Type: application/json" \
      -d "$payload" -w '\n%{http_code}'
  else
    curl -sS -X "$method" "$API$path" \
      -H "Authorization: Bearer $GH_TOKEN" \
      -H "Accept: application/vnd.github+json" \
      -H "X-GitHub-Api-Version: 2022-11-28" \
      -w '\n%{http_code}'
  fi
}

# Pure-bash JSON string escaping. No Python, no Node, no jq needed — this runs
# on Git Bash for Windows, macOS bash 3.2 and Linux alike.
# Replace typographic punctuation with ASCII equivalents.
#
# Why: Git Bash on Windows re-encodes non-ASCII bytes to the console codepage,
# so an em dash (E2 80 94) arrives at curl as the single byte 0x97. That byte
# is not valid UTF-8 and GitHub answers "Problems parsing JSON". Escaping
# cannot fix this - the bytes are corrupted before the string is built - so
# the characters are normalised here instead.
to_ascii() {
  printf '%s' "$1" | sed \
    -e 's/\xe2\x80\x94/-/g'   -e 's/\xe2\x80\x93/-/g' \
    -e 's/\xe2\x80\x98/'"'"'/g'   -e 's/\xe2\x80\x99/'"'"'/g' \
    -e 's/\xe2\x80\x9c/"/g'    -e 's/\xe2\x80\x9d/"/g' \
    -e 's/\xe2\x80\xa6/.../g'  -e 's/\xc2\xb7/-/g'
}

json_escape() {
  local s
  s=$(to_ascii "$1")
  s=${s//\\/\\\\}      # \ -> \\
  s=${s//\"/\\\"}         # " -> \"
  s=${s//$'\t'/\\t}       # tab
  s=${s//$'\n'/\\n}       # newline
  s=${s//$'\r'/\\r}       # carriage return
  printf '"%s"' "$s"
}

# Pull the human-readable "message" field out of an API error body.
err_msg() {
  local body
  body=$(printf '%s' "$1" | sed '$d')
  case "$body" in
    *'"message"'*)
      printf '%s' "$body" | sed -n 's/.*"message" *: *"\([^"]*\)".*/\1/p' | head -1
      ;;
    *) printf '%s' "$body" | tr -d '\n' | cut -c1-160 ;;
  esac
}

OK_COUNT=0
FAIL_COUNT=0
FAILED_NAMES=""

apply_repo() {
  local name="$1" desc="$2" homepage="$3" topics="$4"

  local payload
  payload=$(printf '{"description":%s,"homepage":%s,"has_issues":true}' \
    "$(json_escape "$desc")" "$(json_escape "$homepage")")

  local out code
  out=$(call PATCH "/repos/$OWNER/$name" "$payload")
  code=$(printf '%s' "$out" | tail -1)
  if [ "$code" = "200" ]; then
    echo "  ✓ description + homepage"
    OK_COUNT=$((OK_COUNT + 1))
  else
    echo "  ✗ description failed (HTTP $code): $(err_msg "$out")"
    FAIL_COUNT=$((FAIL_COUNT + 1))
    FAILED_NAMES="$FAILED_NAMES $name"
    return 1
  fi

  if [ -n "$topics" ]; then
    local tjson="" t
    local IFS=,
    for t in $topics; do
      t="${t// /}"
      [ -z "$t" ] && continue
      tjson="${tjson:+$tjson,}$(json_escape "$t")"
    done
    unset IFS
    tjson="{\"names\":[$tjson]}"
    out=$(call PUT "/repos/$OWNER/$name/topics" "$tjson")
    code=$(printf '%s' "$out" | tail -1)
    if [ "$code" = "200" ]; then
      echo "  ✓ topics"
    else
      echo "  ✗ topics failed (HTTP $code): $(err_msg "$out")"
    fi
  fi
}

# name | description | homepage | topics
# Writes one "name|description|homepage|topics" record per line.
# Kept as a function (not a here-doc on the loop) so this runs on macOS bash 3.2 too.
repo_data() {
cat <<'EOF'
shoe-cleaning|Full-stack laundry & shoe-care platform: multi-step booking, live order tracking and a bulk admin dashboard. React 19 + TypeScript + Firebase.|https://leebrown-let-it-shine.web.app|react,typescript,firebase,firestore,tailwindcss,vite,booking-system,admin-dashboard,saas
beauty-salon|Luxury salon & wellness site with a bespoke Firebase CMS - drag-and-drop gallery, promotions engine with auto-expiry, and WhatsApp booking. React + TypeScript.|https://berly-beauty.web.app|react,typescript,firebase,firestore,tailwindcss,cms,lead-generation,whatsapp
alekyle|Multi-service business platform - shuttle, courier, event decor and mentorship - on one premium glassmorphism design system. Zero runtime dependencies.|https://keen-cocada-018d15.netlify.app/|html,tailwindcss,javascript,landing-page,netlify,glassmorphism,responsive
cloud-deploy-pipeline|Containerised Flask + PostgreSQL app shipped to AWS as code: Terraform modules, 4-stage GitHub Actions pipeline, health-checked deploys and automatic rollback.|https://github.com/SUB-Bzero/cloud-deploy-pipeline#readme|aws,terraform,docker,github-actions,ci-cd,devops,flask,postgresql,infrastructure-as-code,cloudwatch
terlyBuz|Zero-dependency storefront for a natural supplements catalogue in Angola - vanilla JS, localStorage cart and WhatsApp checkout. No build step.|https://github.com/SUB-Bzero/terlyBuz#readme|javascript,vanilla-js,ecommerce,whatsapp,static-site,storefront
Centro-Medico|Clinic management architecture - role-based Firestore security rules, composite index strategy and a React + TypeScript frontend.|https://github.com/SUB-Bzero/Centro-Medico#readme|react,typescript,firebase,firestore,security-rules,healthcare,architecture
Ecommerce-App|Early Leebrown shoe-store e-commerce prototype - the precursor to the production laundry platform.|https://github.com/SUB-Bzero/Ecommerce-App#readme|ecommerce,prototype,archive
clone-batch|Empty scratch repository - no code, kept only for history.|https://github.com/SUB-Bzero|scratch,archive
e-commerce-app|Superseded by Ecommerce-App - this copy is empty. See github.com/SUB-Bzero/Ecommerce-App instead.|https://github.com/SUB-Bzero/Ecommerce-App|ecommerce,archive
CodeByJay|My developer portfolio - dark neon single-page site built with React 19, TypeScript, Vite and Tailwind CSS v4.|https://github.com/SUB-Bzero/CodeByJay#readme|portfolio,react,typescript,tailwindcss,vite,personal-website,frontend
EOF
}

repo_data | while IFS='|' read -r name desc homepage topics; do
  [ -z "${name:-}" ] && continue
  echo "→ $name"
  apply_repo "$name" "$desc" "$homepage" "$topics"
done

echo
if [ "$FAIL_COUNT" -eq 0 ]; then
  echo "Done: $OK_COUNT/$((OK_COUNT + FAIL_COUNT)) repos updated successfully."
  echo "Check https://github.com/SUB-Bzero?tab=repositories"
else
  echo "Done with errors: $OK_COUNT succeeded, $FAIL_COUNT failed."
  echo "Failed:$FAILED_NAMES"
  echo "Check https://github.com/SUB-Bzero?tab=repositories"
  exit 1
fi
echo
echo "Note: clone-batch and e-commerce-app are empty repos - deleting them is"
echo "better than describing them."
