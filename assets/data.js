window.PORTFOLIO_DATA = {
  "projects": [
    {
      "title": "GoReview AI",
      "repo": "GoReview-AI",
      "category": "devtools",
      "num": "01",
      "color": "pink",
      "headline": "Static analysis, with intelligence.",
      "description": "A CLI that surfaces architecture smells in Go and Python, produces maintainability reports, and optionally enriches findings with LLM feedback.",
      "tags": [
        "Go",
        "AST",
        "Python",
        "CLI",
        "LLM"
      ],
      "flow": [
        "Source code",
        "Analyzer",
        "Smell detectors",
        "Score & reports"
      ],
      "status": "Original repository",
      "details": {
        "Problem": "Code reviews need a repeatable way to surface architectural smells rather than relying entirely on manual inspection.",
        "Approach": "A CLI analyzes Go packages using AST and type information, and Python using heuristic parsing. Detectors flag complexity, oversized types and concrete dependencies. Findings feed a maintainability score and terminal, JSON or HTML reports. Optional LLM enrichment provides explanations.",
        "Engineering decisions": "Separate language analysis, detectors, scoring and output; provide machine-readable output and a minimum-score option for CI; keep AI optional.",
        "Limitations": "Python parsing is approximate; scores are heuristic, not security certifications. AI modes may transmit source or finding metadata. Source stripping is not secret redaction.",
        "Discuss in an interview": "How would you measure false positives, calibrate thresholds and add another language? How would you make static analysis reproducible in CI?",
        "Next evidence to add": "Reproducible sample reports, detector precision fixtures and performance benchmarks."
      }
    },
    {
      "title": "Diamond",
      "repo": "Diamond",
      "category": "ai",
      "num": "02",
      "color": "purple",
      "headline": "Build knowledge that sticks.",
      "description": "A Go learning workspace connecting Obsidian, Neovim and adaptive practice through a browser interface.",
      "tags": [
        "Go",
        "Obsidian",
        "Neovim",
        "LLM"
      ],
      "flow": [
        "Obsidian",
        "Go service",
        "Mastery engine",
        "Practice"
      ],
      "status": "Original repository",
      "details": {
        "Problem": "Notes alone do not guarantee retention. Practice should connect back to study material and adapt to demonstrated understanding.",
        "Approach": "A Go HTTP service exposes a browser study interface, a persistence layer, adaptive mastery tracking and an OpenAI-compatible LLM client. Obsidian is the knowledge source, and Neovim is an additional interface.",
        "Engineering decisions": "Separate the server, store, adaptive logic and LLM integration; support existing editor and knowledge workflows rather than requiring a new notes ecosystem.",
        "Limitations": "AI requests can send study content to the configured provider. Adaptive scores are not automatically evidence of educational effectiveness.",
        "Discuss": "What is a useful mastery signal? How do you schedule review, handle incorrect generated flashcards and protect a local vault?",
        "Next evidence": "Demo using synthetic notes, test fixtures for scheduling, and a measurable retention experiment."
      }
    },
    {
      "title": "AI Mentor Avatar",
      "repo": "AI-Mentor-Avatar",
      "category": "ai",
      "num": "03",
      "color": "cyan",
      "headline": "A mentor, not an answer machine.",
      "description": "A local Socratic Python tutor with an editor, execution console, speech and persistent learning evidence.",
      "tags": [
        "Python",
        "SQLite",
        "Docker",
        "AI"
      ],
      "flow": [
        "Code editor",
        "Execution",
        "Learning evidence",
        "Mentor"
      ],
      "status": "Local prototype",
      "details": {
        "Problem": "An AI coding assistant can give away answers without helping the learner understand the underlying concepts.",
        "Approach": "A local Socratic Python mentor combines a code editor, execution console, deterministic exercise checks, hints, speech input/output and SQLite-backed learning evidence. A configured LLM can generate mentoring responses; scripted hints support demo use without a key.",
        "Engineering decisions": "Link mentor feedback to recorded execution results; persist attempts and hints; make code execution opt-in via Docker and provide a local demo path.",
        "Limitations": "Local-only, unauthenticated prototype. Docker execution is not a hardened multi-tenant sandbox. Output-based tests can be spoofed; learning metrics are formative proxies. Speech availability depends on browser support.",
        "Discuss": "How do you prevent answer leakage, evaluate learning gain and securely isolate arbitrary code?",
        "Next evidence": "Demonstration video, controlled learning evaluation, stronger sandbox design and reproducible security tests."
      }
    },
    {
      "title": "Distributed Order System",
      "repo": "microservices-order-system",
      "category": "systems",
      "num": "04",
      "color": "green",
      "headline": "Events as the source of truth.",
      "description": "An academic order management system built around CQRS, event sourcing and streaming analytics.",
      "tags": [
        "Java",
        "Spring",
        "Axon",
        "Kafka",
        "React"
      ],
      "flow": [
        "Gateway",
        "Order service",
        "Event store",
        "Read models"
      ],
      "status": "Academic project",
      "details": {
        "Problem": "Model order management across customer, inventory and order domains while supporting separate analytics.",
        "Approach": "The documented architecture uses Spring Boot, Axon Framework and Axon Server for event sourcing and CQRS, Kafka Streams for analytics, MySQL read projections, Eureka, Gateway, Config Server, Keycloak and React.",
        "Engineering decisions": "Separate service responsibilities and query projections from command-side state; use centralized configuration and discovery; isolate analytics processing.",
        "Limitations": "Delivery guarantees, idempotency, projection replay and authorization behavior need runtime verification. No throughput or availability claim.",
        "Discuss": "Event sourcing versus conventional CRUD; eventual consistency; retries, duplicate events, sagas and consumer offsets.",
        "Next evidence": "End-to-end trace of one order, replay test, duplicate-event test, and documented failure scenarios."
      }
    },
    {
      "title": "EBank Microservices",
      "repo": "ebank-microservices-app",
      "category": "systems",
      "num": "05",
      "color": "orange",
      "headline": "Conversational service architecture.",
      "description": "A microservices demonstration combining Spring Cloud, service discovery, resilience and MCP-enabled AI.",
      "tags": [
        "Java",
        "Spring AI",
        "MCP",
        "Angular"
      ],
      "flow": [
        "Angular",
        "Gateway",
        "Services",
        "MCP tools"
      ],
      "status": "Academic demo",
      "details": {
        "Problem": "Combine conventional microservice APIs with conversational access to business information.",
        "Approach": "Customer and account services, a reactive gateway, Eureka, OpenFeign and Resilience4j provide the service foundation. A Spring AI chatbot uses MCP tools, with documented web, Discord and Telegram interfaces. Angular is the web frontend.",
        "Engineering decisions": "Separate business services from chatbot orchestration; use service discovery and circuit breakers; expose model-facing capabilities through explicit MCP interfaces.",
        "Limitations": "Academic demo, not a production banking platform. Authentication, authorization, tool safety and failure behavior should be demonstrated rather than inferred.",
        "Discuss": "How do service discovery and circuit breakers work? Why expose tools instead of giving an LLM unrestricted database access?",
        "Next evidence": "Sanitized chatbot demo, tool authorization tests and fault-tolerance scenario."
      }
    },
    {
      "title": "SpamFilter",
      "repo": "SpamFilter",
      "category": "data",
      "num": "06",
      "color": "yellow",
      "headline": "Machine learning from first principles.",
      "description": "A Go implementation of multinomial Naive Bayes classification using word frequencies and Laplace smoothing.",
      "tags": [
        "Go",
        "Naive Bayes",
        "NLP"
      ],
      "flow": [
        "Emails",
        "Token counts",
        "Log scores",
        "Spam / ham"
      ],
      "status": "Original repository",
      "details": {
        "Problem": "Classify email text as spam or ham without relying on a high-level ML framework.",
        "Approach": "Tokenize email text, count word occurrences in the Enron training corpus, compute class priors and Laplace-smoothed likelihoods, and compare log-probability scores. The higher score determines the predicted class.",
        "Engineering decisions": "Use frequency maps for the training representation, smoothing for unseen words, and logarithms to avoid underflow.",
        "Limitations": "Bag-of-words discards word order. Repository documentation alone does not establish accuracy, generalization or robustness against distribution shift.",
        "Discuss": "Why use logarithms? What does the independence assumption mean? How would you prevent train/test leakage and evaluate precision, recall and F1?",
        "Next evidence": "Held-out test script, confusion matrix, corpus split documentation and baseline comparison."
      }
    }
  ],
  "repositories": [
    {
      "name": "AI-Mentor-Avatar",
      "url": "https://github.com/YosaZiege/AI-Mentor-Avatar",
      "note": "Case study available",
      "group": "Featured engineering"
    },
    {
      "name": "Diamond",
      "url": "https://github.com/YosaZiege/Diamond",
      "note": "Case study available",
      "group": "Featured engineering"
    },
    {
      "name": "ebank-microservices-app",
      "url": "https://github.com/YosaZiege/ebank-microservices-app",
      "note": "Case study available",
      "group": "Featured engineering"
    },
    {
      "name": "GoReview-AI",
      "url": "https://github.com/YosaZiege/GoReview-AI",
      "note": "Case study available",
      "group": "Featured engineering"
    },
    {
      "name": "microservices-order-system",
      "url": "https://github.com/YosaZiege/microservices-order-system",
      "note": "Case study available",
      "group": "Featured engineering"
    },
    {
      "name": "SpamFilter",
      "url": "https://github.com/YosaZiege/SpamFilter",
      "note": "Case study available",
      "group": "Featured engineering"
    },
    {
      "name": "Cv-page",
      "url": "https://github.com/YosaZiege/Cv-page",
      "note": "Public repository; not individually audited",
      "group": "Portfolio and profile"
    },
    {
      "name": "hyperdoc",
      "url": "https://github.com/YosaZiege/hyperdoc",
      "note": "This portfolio",
      "group": "Portfolio and profile"
    },
    {
      "name": "my-portfolio",
      "url": "https://github.com/YosaZiege/my-portfolio",
      "note": "Public repository; not individually audited",
      "group": "Portfolio and profile"
    },
    {
      "name": "YosaZiege",
      "url": "https://github.com/YosaZiege/YosaZiege",
      "note": "Public repository; not individually audited",
      "group": "Portfolio and profile"
    },
    {
      "name": "dotfiles",
      "url": "https://github.com/YosaZiege/dotfiles",
      "note": "Fork of 00xtrkh/dotfiles",
      "group": "Known upstream forks"
    },
    {
      "name": "learnharness",
      "url": "https://github.com/YosaZiege/learnharness",
      "note": "Upstream project; not presented as original",
      "group": "Known upstream forks"
    },
    {
      "name": "osyx",
      "url": "https://github.com/YosaZiege/osyx",
      "note": "Upstream project; not presented as original",
      "group": "Known upstream forks"
    },
    {
      "name": "GoReviewAi",
      "url": "https://github.com/YosaZiege/GoReviewAi",
      "note": "Archived",
      "group": "Archived repositories"
    },
    {
      "name": "react-todoapp-golang-client",
      "url": "https://github.com/YosaZiege/react-todoapp-golang-client",
      "note": "Archived",
      "group": "Archived repositories"
    },
    {
      "name": "Testting-repo",
      "url": "https://github.com/YosaZiege/Testting-repo",
      "note": "Archived",
      "group": "Archived repositories"
    },
    {
      "name": "Activite-Pratique-AOP",
      "url": "https://github.com/YosaZiege/Activite-Pratique-AOP",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "AI-prompts-App",
      "url": "https://github.com/YosaZiege/AI-prompts-App",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "angular-basics",
      "url": "https://github.com/YosaZiege/angular-basics",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Atelier-S-curit-des-endpoints-et-supervision-SIEM-PFM",
      "url": "https://github.com/YosaZiege/Atelier-S-curit-des-endpoints-et-supervision-SIEM-PFM",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "aura-clothing",
      "url": "https://github.com/YosaZiege/aura-clothing",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Banking-System",
      "url": "https://github.com/YosaZiege/Banking-System",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "clone-enset-challenge",
      "url": "https://github.com/YosaZiege/clone-enset-challenge",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "clothingproject",
      "url": "https://github.com/YosaZiege/clothingproject",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "CODE-IT-V8.0-Submition-lmohandissin-s5an",
      "url": "https://github.com/YosaZiege/CODE-IT-V8.0-Submition-lmohandissin-s5an",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Competitive-Problems",
      "url": "https://github.com/YosaZiege/Competitive-Problems",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "cp",
      "url": "https://github.com/YosaZiege/cp",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Cv-Enchancer",
      "url": "https://github.com/YosaZiege/Cv-Enchancer",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "digital-bank",
      "url": "https://github.com/YosaZiege/digital-bank",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "digital-bank-front",
      "url": "https://github.com/YosaZiege/digital-bank-front",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Ebank-Spring",
      "url": "https://github.com/YosaZiege/Ebank-Spring",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "ecommerce",
      "url": "https://github.com/YosaZiege/ecommerce",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Event-Driven-Architecture-Kafka",
      "url": "https://github.com/YosaZiege/Event-Driven-Architecture-Kafka",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "FCC-calculator-app",
      "url": "https://github.com/YosaZiege/FCC-calculator-app",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "FCC-drum-machine",
      "url": "https://github.com/YosaZiege/FCC-drum-machine",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "FCC-markdownApp",
      "url": "https://github.com/YosaZiege/FCC-markdownApp",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "FCC-random-quote-machine",
      "url": "https://github.com/YosaZiege/FCC-random-quote-machine",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "flutter-app",
      "url": "https://github.com/YosaZiege/flutter-app",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Framework-Traitement-Image",
      "url": "https://github.com/YosaZiege/Framework-Traitement-Image",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Game-Jam-itch.io-2025",
      "url": "https://github.com/YosaZiege/Game-Jam-itch.io-2025",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Gojutsu",
      "url": "https://github.com/YosaZiege/Gojutsu",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "i3-configuration",
      "url": "https://github.com/YosaZiege/i3-configuration",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Injection-des-depandances",
      "url": "https://github.com/YosaZiege/Injection-des-depandances",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Java-tp5",
      "url": "https://github.com/YosaZiege/Java-tp5",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "jewelery-site",
      "url": "https://github.com/YosaZiege/jewelery-site",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "kafka-spring-cloud-stream",
      "url": "https://github.com/YosaZiege/kafka-spring-cloud-stream",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "laptop-scapper",
      "url": "https://github.com/YosaZiege/laptop-scapper",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "MedinaMap-Demo",
      "url": "https://github.com/YosaZiege/MedinaMap-Demo",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "MedinaMapFront",
      "url": "https://github.com/YosaZiege/MedinaMapFront",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Memory-game-odin-project",
      "url": "https://github.com/YosaZiege/Memory-game-odin-project",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "micro-service-spring-boot",
      "url": "https://github.com/YosaZiege/micro-service-spring-boot",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "micro-services-app",
      "url": "https://github.com/YosaZiege/micro-services-app",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "microservice-rest",
      "url": "https://github.com/YosaZiege/microservice-rest",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "ml-housing-price-service",
      "url": "https://github.com/YosaZiege/ml-housing-price-service",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "ML-Price-Prediction-Model",
      "url": "https://github.com/YosaZiege/ML-Price-Prediction-Model",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "mobile-ecommerce-app",
      "url": "https://github.com/YosaZiege/mobile-ecommerce-app",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "mock-service",
      "url": "https://github.com/YosaZiege/mock-service",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Mongodb-client-nodejs",
      "url": "https://github.com/YosaZiege/Mongodb-client-nodejs",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Moviesiteclone",
      "url": "https://github.com/YosaZiege/Moviesiteclone",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "my-neovim-config",
      "url": "https://github.com/YosaZiege/my-neovim-config",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "n7-game-club-hub",
      "url": "https://github.com/YosaZiege/n7-game-club-hub",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "network-filter",
      "url": "https://github.com/YosaZiege/network-filter",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "neural-network-patterns",
      "url": "https://github.com/YosaZiege/neural-network-patterns",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "neural-networks",
      "url": "https://github.com/YosaZiege/neural-networks",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "next-wix-ecommerce",
      "url": "https://github.com/YosaZiege/next-wix-ecommerce",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "nvim",
      "url": "https://github.com/YosaZiege/nvim",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Observer-Decorator-Composite",
      "url": "https://github.com/YosaZiege/Observer-Decorator-Composite",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Ocr-golang-back",
      "url": "https://github.com/YosaZiege/Ocr-golang-back",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Ocr-golang-front",
      "url": "https://github.com/YosaZiege/Ocr-golang-front",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "ocr-golang-site",
      "url": "https://github.com/YosaZiege/ocr-golang-site",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "oracle-project",
      "url": "https://github.com/YosaZiege/oracle-project",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "OREGALE",
      "url": "https://github.com/YosaZiege/OREGALE",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Pattern-Adapter",
      "url": "https://github.com/YosaZiege/Pattern-Adapter",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Pattern-Creation",
      "url": "https://github.com/YosaZiege/Pattern-Creation",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Pattern-Strategy",
      "url": "https://github.com/YosaZiege/Pattern-Strategy",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Pomodoro-App",
      "url": "https://github.com/YosaZiege/Pomodoro-App",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "quail-backend-go",
      "url": "https://github.com/YosaZiege/quail-backend-go",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "rahioui-youssef-designpatterns-enset",
      "url": "https://github.com/YosaZiege/rahioui-youssef-designpatterns-enset",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "RAHIOUI-YOUSSEF-EXAM-JEE",
      "url": "https://github.com/YosaZiege/RAHIOUI-YOUSSEF-EXAM-JEE",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "rahioui-youssef-examen-sd-enset",
      "url": "https://github.com/YosaZiege/rahioui-youssef-examen-sd-enset",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "react-golang-todo-server",
      "url": "https://github.com/YosaZiege/react-golang-todo-server",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "reclamation-app-mobile",
      "url": "https://github.com/YosaZiege/reclamation-app-mobile",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "scrapper",
      "url": "https://github.com/YosaZiege/scrapper",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Securite-Systemes-Distribues",
      "url": "https://github.com/YosaZiege/Securite-Systemes-Distribues",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Sessions-GDG-Problem-Solving",
      "url": "https://github.com/YosaZiege/Sessions-GDG-Problem-Solving",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Shell-in-golang",
      "url": "https://github.com/YosaZiege/Shell-in-golang",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "Sillicon-rally-N7SEC_X_GDG",
      "url": "https://github.com/YosaZiege/Sillicon-rally-N7SEC_X_GDG",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "site-caille",
      "url": "https://github.com/YosaZiege/site-caille",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Soap-Service-with-Mock-Script",
      "url": "https://github.com/YosaZiege/Soap-Service-with-Mock-Script",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Sorting-algorthims-graph",
      "url": "https://github.com/YosaZiege/Sorting-algorthims-graph",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "spam-filter-go",
      "url": "https://github.com/YosaZiege/spam-filter-go",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Spring-MVC",
      "url": "https://github.com/YosaZiege/Spring-MVC",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "streamlit_abonnement_cervice",
      "url": "https://github.com/YosaZiege/streamlit_abonnement_cervice",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "System-Distribue",
      "url": "https://github.com/YosaZiege/System-Distribue",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Ticket-booking-platform",
      "url": "https://github.com/YosaZiege/Ticket-booking-platform",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Tp-java",
      "url": "https://github.com/YosaZiege/Tp-java",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "TP4-Java",
      "url": "https://github.com/YosaZiege/TP4-Java",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "Url-Shortner-golang",
      "url": "https://github.com/YosaZiege/Url-Shortner-golang",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    },
    {
      "name": "usa-gdp-graphe",
      "url": "https://github.com/YosaZiege/usa-gdp-graphe",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "vfd-solutions",
      "url": "https://github.com/YosaZiege/vfd-solutions",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "wellness-aethel",
      "url": "https://github.com/YosaZiege/wellness-aethel",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "yoom",
      "url": "https://github.com/YosaZiege/yoom",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "youssef-rahioui-test-adria-pfe-27",
      "url": "https://github.com/YosaZiege/youssef-rahioui-test-adria-pfe-27",
      "note": "Public repository; not individually audited",
      "group": "Other repository entries"
    },
    {
      "name": "youtube-dowloader-script",
      "url": "https://github.com/YosaZiege/youtube-dowloader-script",
      "note": "Reported size: 0 KB; inspect source",
      "group": "Other repository entries"
    }
  ],
  "roles": [
    [
      "DBWAGGLE",
      "Part-time Mobile Developer",
      "Mobile application development"
    ],
    [
      "Aliveness Ventures",
      "Software Engineer Intern",
      "Software engineering"
    ],
    [
      "Sofac",
      "Developer Intern",
      "Application development"
    ],
    [
      "Atos",
      "Front-end Developer Intern",
      "Frontend engineering"
    ],
    [
      "Upwork",
      "Freelance Developer",
      "Independent development"
    ]
  ]
};
