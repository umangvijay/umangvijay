# Umang Vijay

I build Python tools for AI agents and retrieval systems. I study what happens when a tool fails, a search returns the same document twice, or a model produces a query that looks right but won’t run.

[Interactive portfolio](https://umangvijay.github.io/ml-Projects/showcase/) · [Engineering notes](https://umangvijay.github.io/ml-Projects/showcase/#journal) · [Devpost](https://devpost.com/umangvijay35) · [LinkedIn](https://www.linkedin.com/in/umangvijay/)

## Projects

| Project | Engineering focus | Explore |
| --- | --- | --- |
| [SANDTABLE](https://github.com/umangvijay/SANDTABLE-Formally-AgentOS-Google-Devpost) | Plans workflows as task graphs and builds MCP connectors for missing tools. | [Scheduler simulation](https://umangvijay.github.io/ml-Projects/showcase/agentos/) · [Devpost](https://devpost.com/software/agentos-e0wuf1) |
| [ASTRAEA](https://github.com/umangvijay/ASTRAEA-formally-PUNARVASU) | Coordinates approvals, recovery and event streams. Its SQL evaluator compares query results with reference rows. | [Workflow simulation](https://umangvijay.github.io/ml-Projects/showcase/astraea/) |
| [VeyRune](https://github.com/umangvijay/VeyRune) | Exposes goal submission and run history through FastAPI. A circuit breaker limits retries while tools recover. | [Recovery tests](https://github.com/umangvijay/VeyRune/pull/1) |
| [ANIMA](https://github.com/umangvijay/ANIMA-Formally-Ai-Doctor) | Explores report analysis and patient history with a browser interface and local Python account storage. | [Synthetic report demo](https://umangvijay.github.io/ml-Projects/showcase/ai-doctor/) |
| [Code Sarthi](https://github.com/umangvijay/Code-Sarthi-Ai-For-Bharat-Hackathon) | Combines Hinglish code explanations with retrieval over PDF passages. | [Browser demo](https://umangvijay.github.io/ml-Projects/showcase/code-sarthi/) |
| [Health Report Intelligence](https://github.com/umangvijay/Health-Report-Intelligence-API-using-RAG) | A separate RAG project for working with report data. | [Session checks](https://github.com/umangvijay/Health-Report-Intelligence-API-using-RAG/pull/1) |

[External SANDTABLE demo](https://candidate---agentos-frontend-c5svbdrizq-uc.a.run.app/get-started) · [Security notes](https://github.com/umangvijay/SANDTABLE-Formally-AgentOS-Google-Devpost/blob/main/SECURITY.md) · [M8ven assessment history](https://m8ven.ai/mcp/umangvijay/agenticos-google-devpost/history)

The GitHub Pages examples run in the browser. The external SANDTABLE application is separate. Use synthetic inputs only.

## Experiments and engineering notes

- [How much does a repeated search result cost?](https://umangvijay.github.io/ml-Projects/showcase/#lab) Change the top three results and see how recall and reciprocal rank respond. [Run the Python scorer](https://github.com/umangvijay/ml-Projects/tree/main/tools/retrieval-check) without model weights or API keys.
- [Why a daily schedule can move by an hour](https://umangvijay.github.io/ml-Projects/showcase/#journal) explores daylight-saving transitions. [The regression check](https://github.com/umangvijay/ml-Projects/pull/1) compares 816 browser conversions with Python’s timezone database.
- [When a valid SQL query earns partial credit](https://umangvijay.github.io/ml-Projects/showcase/#journal) explains why an empty answer and a query returning zero rows need different scores. [Nine offline checks](https://github.com/umangvijay/ASTRAEA-formally-PUNARVASU/pull/1) cover these and related cases.

Other browser projects include [chess and checkers](https://umangvijay.github.io/ml-Projects/showcase/minimax/) and a [Pokémon card explorer](https://umangvijay.github.io/ml-Projects/showcase/card-explorer/).

## Development

I work with Python, FastAPI, SQL, JavaScript, Git, GitHub Actions, MCP and retrieval-augmented generation. Recent work includes [testing MCP initialization and credential boundaries](https://github.com/umangvijay/SANDTABLE-Formally-AgentOS-Google-Devpost/pull/2) and [preventing a status deadlock in AgentOS automation](https://github.com/umangvijay/AgentOS-an-Automation-tool/pull/1).

[Developer guides](https://umangvijay.github.io/ml-Projects/showcase/#docs) · [Merged pull requests](https://github.com/search?q=is%3Apr+author%3Aumangvijay+is%3Amerged+is%3Apublic&type=pullrequests) · [Pull Shark](https://github.com/umangvijay?achievement=pull-shark&tab=achievements) · [YOLO](https://github.com/umangvijay?achievement=yolo&tab=achievements)
