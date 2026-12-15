![Umang Vijay — AI and data engineering](workflow.svg)

# Umang Vijay

**AI/ML engineer · Agentic AI, MCP infrastructure and retrieval systems**

I build Python services that coordinate tools and evaluate their output. I’m especially interested in two questions. Can an agent pick up where it stopped? And how do we tell whether the documents it retrieved helped?

[Interactive portfolio](https://umangvijay.github.io/ml-Projects/showcase/) · [Projects](#selected-projects) · [Certifications](#professional-certifications) · [Engineering notes](https://umangvijay.github.io/ml-Projects/showcase/#journal) · [LinkedIn](https://www.linkedin.com/in/umangvijay/) · [Devpost](https://devpost.com/umangvijay35)

## Professional certifications

| Credential | Earned | Verification |
| --- | --- | --- |
| **Google Cloud · Generative AI Leader Certification** | 13 Jun 2026 | [Credly badge](https://www.credly.com/badges/43ba59d2-6ca8-444d-9648-1cf0db3f3140) |
| **Google Cloud · Associate Cloud Engineer Certification** | 7 Aug 2026 | [Credly badge](https://www.credly.com/badges/ff7f4987-b52e-46d0-a56c-436039389c31) |
| **Microsoft Certified: Fabric Data Engineer Associate** | 5 Jul 2026 | [Learn record](https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certification/fabric-data-engineer-associate?tab=credentials-tab) |
| **Microsoft Certified: SQL AI Developer Associate** | 9 Sep 2026 | [Learn record](https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certification/developing-ai-enabled-database-solutions?tab=credentials-tab) |
| **Microsoft Certified: Fabric Analytics Engineer Associate** | 11 Dec 2026 | [Learn record](https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certification/fabric-analytics-engineer-associate?tab=credentials-tab) |

[Microsoft Learn profile](https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certifications?tab=credentials-tab) · Learn records may require sign-in. Public share links for the three Microsoft credentials are pending.

## Selected projects

### [SANDTABLE](https://github.com/umangvijay/SANDTABLE-Formally-AgentOS-Google-Devpost)

**Python · FastAPI · MCP**

A planner turns a goal into a graph of dependent tasks. Agents call tools and build MCP connectors when a task needs a missing integration.

[Documentation](https://github.com/umangvijay/SANDTABLE-Formally-AgentOS-Google-Devpost#readme) · [Scheduler simulation](https://umangvijay.github.io/ml-Projects/showcase/agentos/) · [Hackathon entry](https://devpost.com/software/agentos-e0wuf1)

[Security notes](https://github.com/umangvijay/SANDTABLE-Formally-AgentOS-Google-Devpost/blob/main/SECURITY.md) · [M8ven assessment](https://m8ven.ai/mcp/umangvijay/agenticos-google-devpost) · [Grade C on 15 December 2026](https://m8ven.ai/mcp/umangvijay/agenticos-google-devpost/history)

### [ASTRAEA](https://github.com/umangvijay/ASTRAEA-formally-PUNARVASU)

**Python · SQL · TypeScript**

Operators can follow a run through events, approve a step and resume interrupted work. A separate evaluator compares SQL result rows with reference answers.

[Documentation](https://github.com/umangvijay/ASTRAEA-formally-PUNARVASU#readme) · [Workflow simulation](https://umangvijay.github.io/ml-Projects/showcase/astraea/) · [SQL regression tests](https://github.com/umangvijay/ASTRAEA-formally-PUNARVASU/pull/1)

### [VeyRune](https://github.com/umangvijay/VeyRune)

**FastAPI · Python · MCP**

A service accepts goals and exposes run history. Its circuit breaker pauses calls to a failing tool, then allows a trial request to check recovery.

[Documentation](https://github.com/umangvijay/VeyRune#readme) · [Recovery tests](https://github.com/umangvijay/VeyRune/pull/1)

### [ANIMA](https://github.com/umangvijay/ANIMA-Formally-Ai-Doctor)

**Python · Browser interface**

A report analysis prototype keeps a local history so users can revisit earlier results. The browser example uses synthetic data.

[Documentation](https://github.com/umangvijay/ANIMA-Formally-Ai-Doctor#readme) · [Synthetic report demo](https://umangvijay.github.io/ml-Projects/showcase/ai-doctor/)

### [Health Report Intelligence](https://github.com/umangvijay/Health-Report-Intelligence-API-using-RAG)

**Python · Retrieval-augmented generation**

This project explores how an API can retrieve relevant report context. The linked tests check how the account layer handles sessions.

[Documentation](https://github.com/umangvijay/Health-Report-Intelligence-API-using-RAG#readme) · [Session checks](https://github.com/umangvijay/Health-Report-Intelligence-API-using-RAG/pull/1)

### [Code Sarthi](https://github.com/umangvijay/Code-Sarthi-Ai-For-Bharat-Hackathon)

**Python · FAISS · RAG**

A hackathon project for learners who switch between Hindi and English. It indexes PDF passages and retrieves context for Hinglish code explanations.

[Documentation](https://github.com/umangvijay/Code-Sarthi-Ai-For-Bharat-Hackathon#readme) · [Browser demo](https://umangvijay.github.io/ml-Projects/showcase/code-sarthi/)

The Pages demos are browser simulations. Use synthetic examples only for the report projects.

## Engineering practice

`Python` `SQL` `JavaScript` `TypeScript` `FastAPI` `MCP` `FAISS` `GitHub Actions`

- **AI and machine learning** — Generative AI, document retrieval and ranking evaluation.
- **Agents and backend services** — Task graphs, MCP tools, streaming events and retry policies.
- **Data and cloud** — SQL result validation, data engineering and analytics with Microsoft Fabric, and Google Cloud fundamentals.

## Research and technical articles

- [How much does a repeated search result cost?](https://umangvijay.github.io/ml-Projects/showcase/#lab) Change the top three results and see how recall and reciprocal rank respond. [Run the Python scorer](https://github.com/umangvijay/ml-Projects/tree/main/tools/retrieval-check) without model weights or API keys.
- [Why a daily schedule can move by an hour](https://umangvijay.github.io/ml-Projects/showcase/#journal) explores daylight-saving transitions. [The regression check](https://github.com/umangvijay/ml-Projects/pull/1) compares 816 browser conversions with Python’s timezone database.
- [When a valid SQL query earns partial credit](https://umangvijay.github.io/ml-Projects/showcase/#journal) explains why an empty answer and a query returning zero rows need different scores. [Nine offline checks](https://github.com/umangvijay/ASTRAEA-formally-PUNARVASU/pull/1) cover these and related cases.

Other browser projects include [chess and checkers](https://umangvijay.github.io/ml-Projects/showcase/minimax/) and a [Pokémon card explorer](https://umangvijay.github.io/ml-Projects/showcase/card-explorer/).

## Open-source work

In my own repositories I’ve worked on [testing MCP initialization and credential boundaries](https://github.com/umangvijay/SANDTABLE-Formally-AgentOS-Google-Devpost/pull/2) and [preventing a status deadlock in AgentOS automation](https://github.com/umangvijay/AgentOS-an-Automation-tool/pull/1). [Developer guides](https://umangvijay.github.io/ml-Projects/showcase/#docs) · [Merged pull requests](https://github.com/search?q=is%3Apr+author%3Aumangvijay+is%3Amerged+is%3Apublic&type=pullrequests)

## GitHub achievements

[Pull Shark](https://github.com/umangvijay?achievement=pull-shark&tab=achievements) · [YOLO](https://github.com/umangvijay?achievement=yolo&tab=achievements)
