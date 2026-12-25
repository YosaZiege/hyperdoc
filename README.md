# Portfolio — Youssef Rahioui

## Career hyperdoc

Open `index.html` in a browser and select **Open hyperdoc**. The application pairs [Scalian’s PFE posting](https://jobs.smartrecruiters.com/scalian/744000165961229) with a [résumé](Youssef-Rahioui-Resume.pdf) and [cover letter](Youssef-Rahioui-Cover-Letter.pdf). The interactive example at `#review` illustrates the boundary in GoReview AI’s complexity tests.

The homepage player looks beside `index.html` for three H.264/AAC files. It defaults to `tour.mp4` (up to one minute). The other buttons select `resume.mp4` (up to one minute) and `pitch.mp4` (90 seconds to three minutes). A title card is displayed for each missing recording.

## Portfolio website

The repository now includes a complete static Dracula-themed website. It contains a responsive animated landing page, six interactive engineering case studies, technology and experience sections, and a searchable atlas of 104 public repository entries.

**Run locally:** from the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000`. No installation or build step is required.

**Deploy with GitHub Pages:** open [Settings → Pages](https://github.com/YosaZiege/hyperdoc/settings/pages), select **Deploy from a branch**, choose **main** and **/ (root)**, and save. The expected site URL once published is `https://yosaziege.github.io/hyperdoc/`. Publication requires enabling Pages in repository settings.

Website source: `index.html`, `assets/style.css`, `assets/app.js`, `assets/data.js`. The site uses a local snapshot rather than requesting GitHub API data from visitors. Update the snapshot when the portfolio changes. Animations respect the operating system's reduced-motion preference, and an additional motion toggle is provided.

### Engineering ecosystem

The technology section now includes an interactive eight-domain network map, a technology role explorer, a scrolling technology strip, animated cloud and security lab diagrams, and a conceptual delivery pipeline simulation. The expanded domains include Cloud & infrastructure and Security engineering, with links to documented AWS/Wazuh, Keycloak/OAuth/OIDC and Oracle Cloud coursework. Platform familiarity is distinguished from documented lab work; no certification, live security scan or production deployment is implied.

Additional frontend modules: `assets/tech.js` and `assets/tech.css`. No third-party runtime dependency is required.

### Freelance showcase

A dedicated freelance section links to the [public Upwork profile](https://www.upwork.com/freelancers/~01c9fdb651e1e79172) and displays historical profile metrics with a snapshot qualification. Individual client project entries should be added only when the published portfolio or work-history details are available and cleared for public sharing.

The original hyperdoc follows below.


> Full-stack developer · Backend engineering · Developer tooling  
> Final-year software engineering student, ENSET Mohammedia · Class of 2027  
> Morocco · Seeking a PFE (end-of-studies internship)

[GitHub profile](https://github.com/YosaZiege) · [LinkedIn](https://www.linkedin.com/in/rahioui-youssef-18b5182a0/) · [Email](mailto:rahioui.youssef04@gmail.com)

---

## Start here

| Route | What you will find |
| --- | --- |
| [Engineering case studies](CASE-STUDIES.md) | Six projects, their architecture, trade-offs and source evidence |
| [Experience & capabilities](EXPERIENCE.md) | Professional background, technical strengths and interview talking points |
| [Repository atlas](REPOSITORIES.md) | A linked inventory of public repositories, including experiments and archived work |
| [GitHub activity](https://github.com/YosaZiege) | Contributions and current profile |

## What I build

I am interested in the intersection of backend systems, usable interfaces and tools that help developers learn and ship better software. My projects range from static analysis and local-first learning tools to distributed services and classical machine learning.

## Featured work

| Project | Engineering focus | Explore |
| --- | --- | --- |
| **GoReview AI** | Static analysis, heuristic maintainability scoring, optional LLM explanations | [Case study](CASE-STUDIES.md#goreview-ai) · [Source](https://github.com/YosaZiege/GoReview-AI) |
| **Diamond** | Go web application, adaptive practice, Obsidian and Neovim integration | [Case study](CASE-STUDIES.md#diamond) · [Source](https://github.com/YosaZiege/Diamond) |
| **AI Mentor Avatar** | Socratic Python tutoring, code execution, speech and learning evidence | [Case study](CASE-STUDIES.md#ai-mentor-avatar) · [Source](https://github.com/YosaZiege/AI-Mentor-Avatar) |
| **Distributed Order System** | CQRS, event sourcing, Kafka Streams, service boundaries | [Case study](CASE-STUDIES.md#distributed-order-system) · [Source](https://github.com/YosaZiege/microservices-order-system) |
| **EBank Microservices** | Service discovery, gateway, fault tolerance, Spring AI and MCP | [Case study](CASE-STUDIES.md#ebank-microservices) · [Source](https://github.com/YosaZiege/ebank-microservices-app) |
| **SpamFilter** | Multinomial Naive Bayes implemented in Go | [Case study](CASE-STUDIES.md#spamfilter) · [Source](https://github.com/YosaZiege/SpamFilter) |

Other work: [OCR API](https://github.com/YosaZiege/Ocr-golang-back) / [web client](https://github.com/YosaZiege/Ocr-golang-front) and [Oracle database coursework](https://github.com/YosaZiege/oracle-project). See the atlas for additional web, mobile and academic repositories.

## Technical map

| Area | Technologies and concepts represented in the portfolio |
| --- | --- |
| Backend | Go, Java, Spring Boot, Spring Cloud, REST, Python |
| Distributed systems | Axon, CQRS, event sourcing, Kafka, Eureka, API gateways, Resilience4j |
| Data | PostgreSQL, MySQL, H2, SQLite, sqlc, Naive Bayes |
| Interfaces | React, Next.js, Angular, TypeScript |
| AI & tooling | Static analysis, OpenAI-compatible APIs, MCP, adaptive practice, Neovim |
| Delivery | Docker, GitHub Actions, automated checks |

## Professional background

Experience listed on my GitHub profile includes part-time mobile development at DBWAGGLE, a software engineering internship at Aliveness Ventures, development internships at Sofac and Atos, and freelance development on Upwork. [Read the experience page](EXPERIENCE.md).

## How to read this portfolio

The highlighted repositories are documented projects, not a claim that every project is production-ready or independently authored end to end. Course projects, prototypes, forks and experiments are treated separately. Case studies describe repository documentation and metadata; they are not independent runtime audits. No private repository content is published here.

Last curated: 12 December 2026.
