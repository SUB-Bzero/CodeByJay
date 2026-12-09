#!/usr/bin/env python3
"""
Generate Jay's CV as a print-ready A4 PDF.

    ./.venv-pdf/bin/python cv/build_cv.py

Output: public/Jay-Full-Stack-Developer-CV.pdf (served at /Jay-Full-Stack-Developer-CV.pdf)

Content mirrors src/data/*.ts so the CV and the site stay in sync.
Education is in the EDUCATION list near the top — edit it there, not inline.
"""

from fpdf import FPDF
from fpdf.enums import XPos, YPos
import os

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "fonts")
PUBLIC = os.path.join(HERE, "..", "public")
PHOTO = os.path.join(HERE, "assets", "photo.jpg")

# ---------------------------------------------------------------- content ----
# Two languages. English is the source of truth; Portuguese mirrors it term for
# term (European/African variant: ficheiro, equipa, base de dados, implementação).
# Proper nouns stay untranslated — React, Terraform, and the school name.

NAME = "Jay"
EMAIL = "codebyjay.dev@gmail.com"
GITHUB = "github.com/SUB-Bzero"
SITE = "codebyjay.vercel.app"

CONTENT = {
    "en": {
        "file": "Jay-Full-Stack-Developer-CV.pdf",
        "headline": "Full-Stack Developer & Cloud Engineer",
        "phone": "Available on request",
        "location": "Pretoria, ZA",
        "sections": {
            "profile": "Profile",
            "skills": "Technical Skills",
            "projects": "Selected Projects",
            "experience": "Experience",
            "education": "Education",
        },
        "profile": (
            "Full-stack developer building production web platforms for service businesses — "
            "booking systems, live order tracking, admin dashboards and bespoke content management. "
            "I work across the whole stack: React and TypeScript on the front end, Firebase and "
            "PostgreSQL for data, Terraform and AWS for infrastructure. I own projects end to end, "
            "from database security rules to the deploy pipeline that ships them."
        ),
        "skills": [
            ("Languages", "TypeScript, JavaScript, Python, HTML5, CSS3, HCL (Terraform), Bash"),
            ("Frontend", "React 19, Tailwind CSS v4, Vite, responsive design, accessibility, CSS animation"),
            ("Backend & data", "Firebase (Auth, Firestore, Hosting), Firestore security rules, Node.js, Flask, PostgreSQL, REST APIs"),
            ("Cloud & DevOps", "AWS (EC2, ALB, RDS, ECR, S3, SSM, CloudWatch, SNS), Terraform, Docker, GitHub Actions, CI/CD"),
            ("Also", "Git, Netlify, GA4 / GTM analytics, WhatsApp Business integration"),
            ("Spoken langs", "Portuguese (native), English (fluent)"),
        ],
        "projects": [
            (
                "Leebrown Cleanit — Laundry & Shoe-Care Platform",
                "React 19 · TypeScript · Tailwind CSS · Firebase",
                "leebrown-let-it-shine.web.app",
                "https://leebrown-let-it-shine.web.app",
                [
                    "Multi-step booking for drop-off and pickup/delivery, with a unique tracking code for live order status.",
                    "Admin dashboard for bulk order and payment updates, review moderation and live site-content editing.",
                    "Whitelist-based admin access enforced by Firebase security rules; offline caching for poor connectivity.",
                ],
            ),
            (
                "Automated AWS Deployment Pipeline",
                "Terraform · AWS · Docker · GitHub Actions · Flask · PostgreSQL",
                "github.com/SUB-Bzero/cloud-deploy-pipeline",
                "https://github.com/SUB-Bzero/cloud-deploy-pipeline",
                [
                    "Four-stage CI/CD pipeline: test › build and push to ECR › Terraform apply › deploy via SSM with smoke test.",
                    "Health-checked releases with automatic rollback; CloudWatch alarms routed to SNS email alerts.",
                    "Reusable Terraform modules for VPC, RDS, compute, IAM and monitoring; remote state with S3 and DynamoDB locking.",
                ],
            ),
            (
                "Berly Beauty — Salon Site & CMS",
                "React · TypeScript · Tailwind CSS · Firebase",
                "berly-beauty.web.app",
                "https://berly-beauty.web.app",
                [
                    "Bespoke CMS covering services, gallery, promotions, business hours and social links — no third-party admin panel.",
                    "Drag-and-drop gallery ordering with cache-busting, plus promotions that expire automatically.",
                    "WhatsApp booking flow that pre-fills the appointment details for the customer.",
                ],
            ),
            (
                "Green World Angola — WhatsApp Storefront",
                "HTML · CSS · Vanilla JavaScript",
                "github.com/SUB-Bzero/terlyBuz",
                "https://github.com/SUB-Bzero/terlyBuz",
                [
                    "Zero-dependency product catalogue with a localStorage cart that survives refreshes and drop-outs.",
                    "No build step and no backend cost; orders hand off straight to WhatsApp.",
                ],
            ),
        ],
        "experience": [
            (
                "Freelance Full-Stack Developer",
                "Pretoria, South Africa",
                "2026 — Present",
                [
                    "Design, build and deploy complete web products for local service businesses across laundry, beauty, transport, healthcare and retail.",
                    "Deliver both the customer-facing site and the internal tooling: booking flows, admin dashboards and content management systems.",
                    "Own infrastructure and release process for client deployments, including infrastructure as code and CI/CD.",
                    "Work directly with business owners to translate day-to-day operations into data models and interfaces.",
                ],
            ),
        ],
        "education": [
            (
                "Certificate in Cloud Computing & DevOps with AI",
                "Regenesys Business School",
                "Feb 2026 — Oct 2026",
            ),
            (
                "National Senior Certificate (Grade 12)",
                "Pretoria Secondary School",
                "Completed 2025",
            ),
        ],
    },
    "pt": {
        "file": "Curriculo-Jay-Full-Stack-PT.pdf",
        "headline": "Programador Full-Stack & Engenheiro de Cloud",
        "phone": "Disponível a pedido",
        "location": "Pretória, ZA",
        "sections": {
            "profile": "Perfil",
            "skills": "Competências Técnicas",
            "projects": "Projetos Selecionados",
            "experience": "Experiência",
            "education": "Habilitações",
        },
        "profile": (
            "Programador full-stack a construir plataformas web em produção para empresas de "
            "serviços — marcações, acompanhamento de encomendas em tempo real, painéis de "
            "administração e gestão de conteúdos à medida. Trabalho em toda a stack: React e "
            "TypeScript no front-end, Firebase e PostgreSQL para os dados, Terraform e AWS para a "
            "infraestrutura. Assumo os projetos de ponta a ponta, das regras de segurança da base "
            "de dados ao pipeline de implementação."
        ),
        "skills": [
            ("Linguagens", "TypeScript, JavaScript, Python, HTML5, CSS3, HCL (Terraform), Bash"),
            ("Front-end", "React 19, Tailwind CSS v4, Vite, design responsivo, acessibilidade, animação CSS"),
            ("Back-end e dados", "Firebase (Auth, Firestore, Hosting), regras de segurança Firestore, Node.js, Flask, PostgreSQL, APIs REST"),
            ("Cloud e DevOps", "AWS (EC2, ALB, RDS, ECR, S3, SSM, CloudWatch, SNS), Terraform, Docker, GitHub Actions, CI/CD"),
            ("Também", "Git, Netlify, análise GA4 / GTM, integração WhatsApp Business"),
            ("Idiomas", "Português (nativo), Inglês (fluente)"),
        ],
        "projects": [
            (
                "Leebrown Cleanit — Plataforma de Lavandaria e Calçado",
                "React 19 · TypeScript · Tailwind CSS · Firebase",
                "leebrown-let-it-shine.web.app",
                "https://leebrown-let-it-shine.web.app",
                [
                    "Marcação em vários passos para recolha e entrega, com código de seguimento do estado da encomenda em tempo real.",
                    "Painel de administração para atualizações de encomendas e pagamentos, moderação de avaliações e edição de conteúdos.",
                    "Acesso de administrador por lista de autorização, imposto pelas regras de segurança do Firebase; cache offline.",
                ],
            ),
            (
                "Pipeline de Implementação Automatizada na AWS",
                "Terraform · AWS · Docker · GitHub Actions · Flask · PostgreSQL",
                "github.com/SUB-Bzero/cloud-deploy-pipeline",
                "https://github.com/SUB-Bzero/cloud-deploy-pipeline",
                [
                    "Pipeline CI/CD em quatro fases: testes › build e envio para ECR › aplicação do Terraform › implementação via SSM com teste de fumo.",
                    "Lançamentos com verificação de estado e reversão automática; alarmes CloudWatch para alertas de email via SNS.",
                    "Módulos Terraform reutilizáveis para VPC, RDS, computação, IAM e monitorização; estado remoto em S3 e DynamoDB.",
                ],
            ),
            (
                "Berly Beauty — Site e CMS para Salão",
                "React · TypeScript · Tailwind CSS · Firebase",
                "berly-beauty.web.app",
                "https://berly-beauty.web.app",
                [
                    "CMS à medida para serviços, galeria, promoções, horário e redes sociais — sem painel de terceiros.",
                    "Ordenação da galeria por arrastar e largar com invalidação de cache, e promoções que expiram automaticamente.",
                    "Fluxo de marcação por WhatsApp que pré-preenche os dados da marcação para o cliente.",
                ],
            ),
            (
                "Green World Angola — Loja WhatsApp",
                "HTML · CSS · JavaScript puro",
                "github.com/SUB-Bzero/terlyBuz",
                "https://github.com/SUB-Bzero/terlyBuz",
                [
                    "Catálogo sem dependências, com carrinho em localStorage que resiste a atualizações e quedas de ligação.",
                    "Sem passo de build e sem custo de back-end; as encomendas seguem diretamente para o WhatsApp.",
                ],
            ),
        ],
        "experience": [
            (
                "Programador Full-Stack Independente",
                "Pretória, África do Sul",
                "2026 — Presente",
                [
                    "Concebo, construo e implemento produtos web completos para empresas de serviços locais: lavandaria, beleza, transportes, saúde e retalho.",
                    "Entrego o site virado ao cliente e as ferramentas internas: fluxos de marcação, painéis de administração e gestão de conteúdos.",
                    "Sou responsável pela infraestrutura e pelo processo de lançamento das implementações dos clientes, incluindo CI/CD.",
                    "Trabalho com os proprietários para traduzir as operações do dia a dia em modelos de dados e interfaces.",
                ],
            ),
        ],
        "education": [
            (
                "Certificado em Computação em Nuvem & DevOps com IA",
                "Regenesys Business School",
                "Fev 2026 — Out 2026",
            ),
            (
                "Certificado Nacional de Ensino Secundário (12.º ano)",
                "Pretoria Secondary School",
                "Concluído em 2025",
            ),
        ],
    },
}

# --------------------------------------------------------------- palette ----
INK = (11, 15, 26)
BODY = (44, 52, 66)
MUTED = (120, 130, 145)
ACCENT = (15, 118, 110)
RULE = (222, 226, 232)


# Global type/leading scale. Portuguese runs longer than English and the photo
# block costs vertical space, so each variant gets the largest scale that still
# fits one A4 page. Measured, not guessed — see docs/cv-fit-notes.md.
DENSITY = 1.0
DENSITY_FIT = {
    ("en", True): 0.95,
    ("en", False): 1.00,
    ("pt", True): 0.92,
    ("pt", False): 0.96,
}


class CV(FPDF):
    def __init__(self):
        super().__init__(orientation="P", unit="mm", format="A4")
        self.set_margins(17, 15, 17)
        self.set_auto_page_break(auto=True, margin=14)
        self.add_font("Inter", "", os.path.join(FONTS, "Inter-Regular.ttf"))
        self.add_font("Inter", "B", os.path.join(FONTS, "Inter-Bold.ttf"))
        self.add_font("InterSB", "", os.path.join(FONTS, "Inter-SemiBold.ttf"))
        self.set_text_color(*BODY)

    # -- density scaling --------------------------------------------------
    # Portuguese runs 15-20% longer than English and the photo block costs
    # height, so both variants squeeze type and leading to stay on one page.
    def set_font(self, family="helvetica", style="", size=0):
        super().set_font(family, style, size * DENSITY if size else size)

    def cell(self, w=None, h=None, *args, **kwargs):
        if h:
            h *= DENSITY
        return super().cell(w, h, *args, **kwargs)

    def multi_cell(self, w, h=None, *args, **kwargs):
        if h:
            h *= DENSITY
        return super().multi_cell(w, h, *args, **kwargs)

    def ln(self, h=None):
        return super().ln(h * DENSITY if h else h)

    # -- helpers ----------------------------------------------------------
    @property
    def w_avail(self):
        return self.w - self.l_margin - self.r_margin

    def body(self, text, size=9, h=4.2, color=BODY, style="", family="Inter", after=0):
        self.set_font(family, style, size)
        self.set_text_color(*color)
        self.multi_cell(self.w_avail, h, text,
                        new_x=XPos.LMARGIN, new_y=YPos.NEXT, align="L")
        if after:
            self.ln(after)

    def section(self, label, after=2.6):
        self.ln(after + 0.2)
        self.set_font("Inter", "B", 8.2)
        self.set_text_color(*ACCENT)
        self.cell(self.w_avail, 4.2, label.upper(), new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        y = self.get_y() + 0.9
        self.set_draw_color(*RULE)
        self.set_line_width(0.25)
        self.line(self.l_margin, y, self.w - self.r_margin, y)
        self.set_y(y + 1.9)

    def link_row(self, label, url, size=8.2):
        """Left label, right-aligned clickable URL on the same baseline."""
        self.set_font("Inter", "", size)
        self.set_text_color(*MUTED)
        self.cell(self.w_avail * 0.55, 3.9, label, new_x=XPos.LEFT, new_y=YPos.TOP)
        self.set_font("Inter", "", size)
        self.set_text_color(*ACCENT)
        wl = self.get_string_width(url) + 1.5
        self.set_x(self.w - self.r_margin - wl)
        self.cell(wl, 3.9, url, link=url, new_x=XPos.LMARGIN, new_y=YPos.NEXT)


def build(lang="en", photo=True):
    global DENSITY
    DENSITY = DENSITY_FIT.get((lang, photo), 1.0)
    data = CONTENT[lang]
    pdf = CV()
    pdf.add_page()

    head_w = pdf.w_avail
    photo_w = 26.0
    if photo:
        head_w = pdf.w_avail - photo_w - 6.0

    # ---- masthead -------------------------------------------------------
    y_top = pdf.get_y()
    pdf.set_font("Inter", "B", 23)
    pdf.set_text_color(*INK)
    pdf.cell(head_w, 10, NAME, new_x=XPos.LEFT, new_y=YPos.TOP)

    pdf.set_xy(pdf.l_margin, y_top + 11.0)
    pdf.set_font("InterSB", "", 10.6)
    pdf.set_text_color(*ACCENT)
    pdf.multi_cell(head_w, 5.2, data["headline"], new_x=XPos.LMARGIN, new_y=YPos.NEXT)

    if photo:
        pdf.image(PHOTO, x=pdf.w - pdf.r_margin - photo_w, y=y_top - 1.0,
                  w=photo_w, h=photo_w * 4 / 3)
        pdf.set_y(max(pdf.get_y(), y_top - 1.0 + photo_w * 4 / 3) + 0.4)
    pdf.set_y(pdf.get_y() + 1.2)

    # contact strip — measured first, wrapped across lines, and never truncated
    pdf.ln(2.0)
    pdf.set_font("Inter", "", 8.6)
    y = pdf.get_y()
    gap = 3.2
    dot_w = 2.4
    avail = pdf.w - pdf.l_margin - pdf.r_margin

    links = [(EMAIL, f"mailto:{EMAIL}"), (GITHUB, f"https://{GITHUB}"),
             (SITE, f"https://{SITE}"), (data["location"], None), (data["phone"], None)]

    lines, cur, cur_w = [], [], 0.0
    for txt, url in links:
        w = pdf.get_string_width(txt)
        need = w if not cur else dot_w + gap + w
        if cur and cur_w + need > avail:
            lines.append(cur)
            cur, cur_w = [(txt, url, w)], w
        else:
            cur.append((txt, url, w))
            cur_w += need
    if cur:
        lines.append(cur)

    for row, line in enumerate(lines):
        x = pdf.l_margin
        pdf.set_xy(x, y)
        for j, (txt, url, w) in enumerate(line):
            if j:
                pdf.set_x(x)
                pdf.set_text_color(*RULE)
                pdf.cell(dot_w + gap, 4.2, "•", new_x=XPos.LEFT, new_y=YPos.TOP)
                x += dot_w + gap
            pdf.set_x(x)
            pdf.set_text_color(*(ACCENT if url else MUTED))
            pdf.cell(w + 0.6, 4.2, txt, link=url, new_x=XPos.LEFT, new_y=YPos.TOP)
            x += w + 0.6
        y += 4.2
    pdf.set_y(y + 0.9)
    pdf.set_draw_color(*INK)
    pdf.set_line_width(0.6)
    pdf.line(pdf.l_margin, pdf.get_y(), pdf.w - pdf.r_margin, pdf.get_y())

    # ---- profile --------------------------------------------------------
    pdf.section(data["sections"]["profile"])
    pdf.body(data["profile"], size=9, h=4.4)

    # ---- skills ---------------------------------------------------------
    pdf.section(data["sections"]["skills"])
    for label, value in data["skills"]:
        pdf.set_font("InterSB", "", 8.6)
        pdf.set_text_color(*INK)
        y0 = pdf.get_y()
        pdf.cell(27, 4.3, label, new_x=XPos.LEFT, new_y=YPos.TOP)
        pdf.set_xy(pdf.l_margin + 27, y0)
        pdf.body(value, size=8.6, h=4.15)

    # ---- projects -------------------------------------------------------
    pdf.section(data["sections"]["projects"])
    for i, (title, stack, link_text, link_url, bullets) in enumerate(data["projects"]):
        if i:
            # hairline separator so each project reads as a distinct block
            y = pdf.get_y() + 1.5
            pdf.set_draw_color(*RULE)
            pdf.set_line_width(0.2)
            pdf.line(pdf.l_margin, y, pdf.w - pdf.r_margin, y)
            pdf.set_y(y + 2.6)
        pdf.set_font("InterSB", "", 9.6)
        pdf.set_text_color(*INK)
        pdf.cell(pdf.w_avail * 0.62, 4.6, title, new_x=XPos.LEFT, new_y=YPos.TOP)

        pdf.set_font("Inter", "", 7.6)
        pdf.set_text_color(*ACCENT)
        wl = pdf.get_string_width(link_text) + 1
        pdf.set_x(pdf.w - pdf.r_margin - wl)
        pdf.cell(wl, 4.6, link_text, link=link_url, new_x=XPos.LMARGIN, new_y=YPos.NEXT)

        pdf.set_font("Inter", "", 8.1)
        pdf.set_text_color(*MUTED)
        pdf.cell(0, 4.1, stack, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
        pdf.ln(0.5)

        for b in bullets:
            pdf.set_font("Inter", "", 8.55)
            pdf.set_text_color(*BODY)
            pdf.set_x(pdf.l_margin + 2.2)
            pdf.cell(3.4, 3.95, "–", new_x=XPos.LEFT, new_y=YPos.TOP)
            pdf.set_x(pdf.l_margin + 5.6)
            pdf.multi_cell(pdf.w_avail - 5.6, 3.95, b,
                           new_x=XPos.LMARGIN, new_y=YPos.NEXT, align="L")

    # ---- experience -----------------------------------------------------
    pdf.section(data["sections"]["experience"])
    for role, place, period, bullets in data["experience"]:
        pdf.set_font("InterSB", "", 9.6)
        pdf.set_text_color(*INK)
        pdf.cell(pdf.w_avail * 0.62, 4.6, role, new_x=XPos.LEFT, new_y=YPos.TOP)
        pdf.set_font("Inter", "", 8.2)
        pdf.set_text_color(*MUTED)
        wl = pdf.get_string_width(period) + 1
        pdf.set_x(pdf.w - pdf.r_margin - wl)
        pdf.cell(wl, 4.6, period, new_x=XPos.LMARGIN, new_y=YPos.NEXT)

        pdf.set_font("Inter", "", 8.4)
        pdf.set_text_color(*MUTED)
        pdf.cell(0, 4.1, place, new_x=XPos.LMARGIN, new_y=YPos.NEXT)

        for b in bullets:
            pdf.set_font("Inter", "", 8.55)
            pdf.set_text_color(*BODY)
            pdf.set_x(pdf.l_margin + 2.2)
            pdf.cell(3.4, 3.95, "–", new_x=XPos.LEFT, new_y=YPos.TOP)
            pdf.set_x(pdf.l_margin + 5.6)
            pdf.multi_cell(pdf.w_avail - 5.6, 3.95, b,
                           new_x=XPos.LMARGIN, new_y=YPos.NEXT, align="L")

    # ---- education ------------------------------------------------------
    pdf.section(data["sections"]["education"])
    for i, (qualification, institution, period) in enumerate(data["education"]):
        if i:
            pdf.ln(1.0)
        pdf.set_font("InterSB", "", 9.6)
        pdf.set_text_color(*INK)
        pdf.cell(pdf.w_avail * 0.66, 4.6, qualification, new_x=XPos.LEFT, new_y=YPos.TOP)

        pdf.set_font("Inter", "", 8.2)
        pdf.set_text_color(*MUTED)
        wl = pdf.get_string_width(period) + 1
        pdf.set_x(pdf.w - pdf.r_margin - wl)
        pdf.cell(wl, 4.6, period, new_x=XPos.LMARGIN, new_y=YPos.NEXT)

        pdf.set_font("Inter", "", 8.4)
        pdf.set_text_color(*MUTED)
        pdf.cell(0, 4.1, institution, new_x=XPos.LMARGIN, new_y=YPos.NEXT)

    stem = data["file"][:-4]
    name = data["file"] if photo else f"{stem}-ATS.pdf"
    out = os.path.join(PUBLIC, name)
    pdf.output(out)
    tag = "photo" if photo else "ATS"
    print(f"wrote {os.path.basename(out)} [{lang}/{tag}] "
          f"({os.path.getsize(out) / 1024:.1f} kB), {pdf.pages_count} page(s)")


def build_all():
    for lang in ("en", "pt"):
        build(lang, photo=True)
        build(lang, photo=False)


if __name__ == "__main__":
    import sys

    if len(sys.argv) > 1 and sys.argv[1] == "all":
        build_all()
    else:
        build()
