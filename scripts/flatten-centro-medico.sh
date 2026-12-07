#!/usr/bin/env bash
# ---------------------------------------------------------------------------
# Flatten SUB-Bzero/Centro-Medico.
#
# The project lives inside "clinic-management-system-architecture (1)" — a
# leftover from extracting a zip. Move its contents to the repo root so the
# repository opens like a normal project.
#
# Handles the trap: the nested folder has its OWN .gitignore with
# Firebase-specific rules that the root .gitignore does not have. Those rules
# are merged into the root one before the nested folder is removed.
#
# Safe by design: clones to a temp dir, works on a new branch, never touches
# main. Nothing is deleted from your machine's working copy.
#
#   bash scripts/flatten-centro-medico.sh
# ---------------------------------------------------------------------------
set -euo pipefail

REPO_URL="${REPO_URL:-https://github.com/SUB-Bzero/Centro-Medico.git}"
NESTED="clinic-management-system-architecture (1)"
BRANCH="${BRANCH:-flatten-project-structure}"
WORK="$(mktemp -d)"

echo "→ cloning into $WORK/Centro-Medico"
git clone --quiet "$REPO_URL" "$WORK/Centro-Medico"
cd "$WORK/Centro-Medico"

if [ ! -d "$NESTED" ]; then
  echo "Nothing to do: '$NESTED' not found (already flattened?)."
  exit 0
fi

git checkout --quiet -b "$BRANCH"

# --- 1. move everything except .gitignore (the root already has one) -------
shopt -s dotglob nullglob
moved=0
for f in "$NESTED"/*; do
  base="$(basename "$f")"
  [ "$base" = ".gitignore" ] && continue
  git mv "$f" .
  moved=$((moved + 1))
done
echo "→ moved $moved entries to the repo root"

# --- 2. merge the nested .gitignore's rules into the root one --------------
MARKER="# --- merged from nested project ---"
if ! grep -qF "$MARKER" .gitignore 2>/dev/null; then
  {
    printf '\n%s\n' "$MARKER"
    printf '# IDE / editor (was only in the nested .gitignore)\n'
    printf '.vscode/\n.idea/\n*.suo\n*.ntvs*\n*.njsproj\n*.sln\n*.sw?\n'
    printf '\n# Firebase debug logs\n'
    printf 'firebase-debug.log*\nfirebase-debug.*.log*\n'
    printf '\n# dataconnect generated files\n'
    printf '.dataconnect\n'
    printf '\n# OS junk\n'
    printf '.DS_Store\nThumbs.db\n'
  } >> .gitignore
  echo "→ merged nested .gitignore rules into the root .gitignore"
else
  echo "→ .gitignore already merged, skipping"
fi

# --- 3. remove the now-empty nested folder --------------------------------
git rm -r --quiet "$NESTED"
echo "→ removed '$NESTED'"

# --- 4. commit and push to a branch (main is untouched) -------------------
git add -A
git commit --quiet -m "Flatten project to the repository root

The project lived inside 'clinic-management-system-architecture (1)', a
leftover from extracting a zip archive. Move it to the root so the repo
opens like a normal project, and merge the nested .gitignore rules
(Firebase debug logs, IDE and OS files) into the root .gitignore.

History is preserved — files were moved with git mv, not re-added."

git push --quiet -u origin "$BRANCH"
echo
echo "✓ Done. Branch '$BRANCH' pushed."
echo
echo "Next: open the PR, check the file list looks right, then merge:"
echo "  https://github.com/SUB-Bzero/Centro-Medico/compare/main...$BRANCH"
