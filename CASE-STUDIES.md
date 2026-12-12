# Engineering case studies

[← Portfolio](README.md) · [Experience](EXPERIENCE.md) · [Repository atlas](REPOSITORIES.md)

These notes summarize the public repositories' documented designs as of 12 December 2026. They distinguish implemented/documented features from proposed improvements. No independent build, deployment, or benchmark was run.

## GoReview AI

**Developer tools · Go · Static analysis · Original repository**

[Source](https://github.com/YosaZiege/GoReview-AI) · [Technical documentation](https://github.com/YosaZiege/GoReview-AI/blob/main/DOCUMENTATION.md)

**Problem:** Code reviews need a repeatable way to surface architectural smells rather than relying entirely on manual inspection.

**Approach:** A CLI analyzes Go packages using AST and type information, and Python using heuristic parsing. Detectors flag complexity, oversized types and concrete dependencies. Findings feed a maintainability score and terminal, JSON or HTML reports. Optional LLM enrichment provides explanations.

```mermaid
flowchart LR
  A[Go or Python source] --> B[Language analyzer]
  B --> C[Smell detectors]
  C --> D[Findings and score]
  D --> E[Terminal JSON HTML]
  D -. optional .-> F[LLM enrichment]
  F --> E
```

**Engineering decisions:** Separate language analysis, detectors, scoring and output; provide machine-readable output and a minimum-score option for CI; keep AI optional.

**Limitations:** Python parsing is approximate; scores are heuristic, not security certifications. AI modes may transmit source or finding metadata. Source stripping is not secret redaction.

**Discuss in an interview:** How would you measure false positives, calibrate thresholds and add another language? How would you make static analysis reproducible in CI?

**Next evidence to add:** Reproducible sample reports, detector precision fixtures and performance benchmarks.

## Diamond

**Learning infrastructure · Go · Local knowledge workflows · Original repository**

[Source](https://github.com/YosaZiege/Diamond) · [Configuration and architecture](https://github.com/YosaZiege/Diamond/blob/main/DIAMOND.md)

**Problem:** Notes alone do not guarantee retention. Practice should connect back to study material and adapt to demonstrated understanding.

**Approach:** A Go HTTP service exposes a browser study interface, a persistence layer, adaptive mastery tracking and an OpenAI-compatible LLM client. Obsidian is the knowledge source, and Neovim is an additional interface.

```mermaid
flowchart LR
  A[Obsidian vault] <--> B[Go server]
  C[Browser] <--> B
  D[Neovim] <--> B
  B <--> E[Study store]
  B --> F[Adaptive practice]
  B -. optional .-> G[LLM provider]
```

**Engineering decisions:** Separate the server, store, adaptive logic and LLM integration; support existing editor and knowledge workflows rather than requiring a new notes ecosystem.

**Limitations:** AI requests can send study content to the configured provider. Adaptive scores are not automatically evidence of educational effectiveness.

**Discuss:** What is a useful mastery signal? How do you schedule review, handle incorrect generated flashcards and protect a local vault?

**Next evidence:** Demo using synthetic notes, test fixtures for scheduling, and a measurable retention experiment.

## AI Mentor Avatar

**Educational AI · Python · Local prototype · Original repository**

[Source and setup](https://github.com/YosaZiege/AI-Mentor-Avatar)

**Problem:** An AI coding assistant can give away answers without helping the learner understand the underlying concepts.

**Approach:** A local Socratic Python mentor combines a code editor, execution console, deterministic exercise checks, hints, speech input/output and SQLite-backed learning evidence. A configured LLM can generate mentoring responses; scripted hints support demo use without a key.

```mermaid
flowchart LR
  A[Learner editor] --> B[Run or check code]
  B --> C[Execution result]
  C --> D[Learning evidence]
  D --> E[Adaptive mentor]
  E --> A
  F[Speech interface] <--> E
```

**Engineering decisions:** Link mentor feedback to recorded execution results; persist attempts and hints; make code execution opt-in via Docker and provide a local demo path.

**Limitations:** Local-only, unauthenticated prototype. Docker execution is not a hardened multi-tenant sandbox. Output-based tests can be spoofed; learning metrics are formative proxies. Speech availability depends on browser support.

**Discuss:** How do you prevent answer leakage, evaluate learning gain and securely isolate arbitrary code?

**Next evidence:** Demonstration video, controlled learning evaluation, stronger sandbox design and reproducible security tests.

## Distributed Order System

**Academic project · Java · Spring Cloud · Event-driven architecture**

[Source](https://github.com/YosaZiege/microservices-order-system)

**Problem:** Model order management across customer, inventory and order domains while supporting separate analytics.

**Approach:** The documented architecture uses Spring Boot, Axon Framework and Axon Server for event sourcing and CQRS, Kafka Streams for analytics, MySQL read projections, Eureka, Gateway, Config Server, Keycloak and React.

```mermaid
flowchart LR
  A[React] --> B[Gateway]
  B --> C[Customer]
  B --> D[Inventory]
  B --> E[Order]
  E --> F[Axon event store]
  F --> G[Read projections]
  E -. event integration .-> H[Kafka analytics]
```

Diagram is a conceptual view of the documented stack, not a verified runtime topology.

**Engineering decisions:** Separate service responsibilities and query projections from command-side state; use centralized configuration and discovery; isolate analytics processing.

**Limitations:** Delivery guarantees, idempotency, projection replay and authorization behavior need runtime verification. No throughput or availability claim.

**Discuss:** Event sourcing versus conventional CRUD; eventual consistency; retries, duplicate events, sagas and consumer offsets.

**Next evidence:** End-to-end trace of one order, replay test, duplicate-event test, and documented failure scenarios.

## EBank Microservices

**Academic demonstration · Java · Spring AI · MCP · Angular**

[Source](https://github.com/YosaZiege/ebank-microservices-app)

**Problem:** Combine conventional microservice APIs with conversational access to business information.

**Approach:** Customer and account services, a reactive gateway, Eureka, OpenFeign and Resilience4j provide the service foundation. A Spring AI chatbot uses MCP tools, with documented web, Discord and Telegram interfaces. Angular is the web frontend.

**Engineering decisions:** Separate business services from chatbot orchestration; use service discovery and circuit breakers; expose model-facing capabilities through explicit MCP interfaces.

**Limitations:** Academic demo, not a production banking platform. Authentication, authorization, tool safety and failure behavior should be demonstrated rather than inferred.

**Discuss:** How do service discovery and circuit breakers work? Why expose tools instead of giving an LLM unrestricted database access?

**Next evidence:** Sanitized chatbot demo, tool authorization tests and fault-tolerance scenario.

## SpamFilter

**Classical machine learning · Go · Original repository**

[Source](https://github.com/YosaZiege/SpamFilter)

**Problem:** Classify email text as spam or ham without relying on a high-level ML framework.

**Approach:** Tokenize email text, count word occurrences in the Enron training corpus, compute class priors and Laplace-smoothed likelihoods, and compare log-probability scores. The higher score determines the predicted class.

**Engineering decisions:** Use frequency maps for the training representation, smoothing for unseen words, and logarithms to avoid underflow.

**Limitations:** Bag-of-words discards word order. Repository documentation alone does not establish accuracy, generalization or robustness against distribution shift.

**Discuss:** Why use logarithms? What does the independence assumption mean? How would you prevent train/test leakage and evaluate precision, recall and F1?

**Next evidence:** Held-out test script, confusion matrix, corpus split documentation and baseline comparison.

---

[← Portfolio](README.md)
