<a href="https://umangvijay.github.io/ml-Projects/showcase/"><img src="./assets/umang.svg" width="100%" alt="Umang Vijay · AI and Machine Learning Engineer · Jaipur, India"></a>

<p align="center">
  <strong><a href="https://umangvijay.github.io/ml-Projects/showcase/">Portfolio</a> &nbsp; · &nbsp; <a href="https://www.linkedin.com/in/umangvijay/">LinkedIn</a> &nbsp; · &nbsp; <a href="https://devpost.com/umangvijay35">Devpost</a></strong>
</p>

I build **Python tools for AI agents** that can pause for human approval and pick up where they left off. I also test how well search systems find the sources a language model needs.

## <img src="./assets/work.svg" width="18" alt=""> Selected projects

<p align="center">
  <a href="https://github.com/umangvijay/SANDTABLE-Formally-AgentOS-Google-Devpost"><img src="./assets/sandtable.svg" width="382" alt="SANDTABLE · Schedule dependent tasks and connect agents to tools with MCP"></a>
  <a href="https://github.com/umangvijay/ASTRAEA-formally-PUNARVASU"><img src="./assets/astraea.svg" width="382" alt="ASTRAEA · Inspect, approve and resume agent workflows"></a>
  <a href="https://github.com/umangvijay/ml-Projects/tree/main/tools/retrieval-check"><img src="./assets/retrieval.svg" width="382" alt="Retrieval Check · Compare search rankings offline with Python and SQLite"></a>
  <a href="https://github.com/umangvijay/Code-Sarthi-Ai-For-Bharat-Hackathon"><img src="./assets/sarthi.svg" width="382" alt="Code Sarthi · Learn Python in English and Hinglish"></a>
</p>

**Try a demo** &nbsp; [Schedule across time zones](https://umangvijay.github.io/ml-Projects/showcase/agentos/) · [Compare SQL rewards](https://umangvijay.github.io/ml-Projects/showcase/astraea/) · [Trace a Python loop](https://umangvijay.github.io/ml-Projects/showcase/code-sarthi/)

<details>
<summary>More projects and hackathons</summary>

- [VeyRune](https://github.com/umangvijay/VeyRune#quick-start) lets you simulate a service failure and watch the first retry without waiting for a real outage.
- [ANIMA](https://github.com/umangvijay/ANIMA-Formally-Ai-Doctor) compares values in a [synthetic report](https://umangvijay.github.io/ml-Projects/showcase/ai-doctor/). The [Health Report Intelligence API](https://github.com/umangvijay/Health-Report-Intelligence-API-using-RAG) returns the passages behind an answer. Both prototypes are for synthetic data only.
- I built [AgentOS](https://devpost.com/software/agentos-e0wuf1), now SANDTABLE, for a Google hackathon and [Code Sarthi](https://github.com/umangvijay/Code-Sarthi-Ai-For-Bharat-Hackathon) for the AI for Bharat hackathon.

[Developer guides](https://umangvijay.github.io/ml-Projects/showcase/#docs) · [Chess and checkers](https://umangvijay.github.io/ml-Projects/showcase/minimax/) · [Card explorer](https://umangvijay.github.io/ml-Projects/showcase/card-explorer/)

</details>

## <img src="./assets/tools.svg" width="18" alt=""> Tools I use

<p align="center">
  <img width="88" src="./assets/stack-python.svg" alt="Python">
  <img width="88" src="./assets/stack-fastapi.svg" alt="FastAPI">
  <img width="88" src="./assets/stack-sql.svg" alt="SQL">
  <img width="88" src="./assets/stack-typescript.svg" alt="TypeScript">
  <img width="88" src="./assets/stack-react.svg" alt="React">
  <img width="88" src="./assets/stack-nextjs.svg" alt="Next.js">
  <img width="88" src="./assets/stack-git.svg" alt="Git">
  <img width="88" src="./assets/stack-cloudrun.svg" alt="Cloud Run">
</p>

## <img src="./assets/notes.svg" width="18" alt=""> Engineering notes

**What does a duplicate search result cost?** My [offline evaluator](https://github.com/umangvijay/ml-Projects/tree/main/tools/retrieval-check) counts each relevant source once. Replacing the second copy of A with B doubles recall. The first useful result still ranks second, so reciprocal rank stays at 0.5.

<a href="https://umangvijay.github.io/ml-Projects/showcase/#lab"><picture><source media="(max-width: 740px)" srcset="./assets/ranking-mobile.svg"><img src="./assets/ranking.svg" width="100%" alt="Expected sources A and B. Changing C, A, A to C, A, B raises recall at three from 50% to 100%. Reciprocal rank stays at 0.5."></picture></a>

[Try the retrieval lab](https://umangvijay.github.io/ml-Projects/showcase/#lab) · [Scoring code](https://github.com/umangvijay/ml-Projects/blob/main/tools/retrieval-check/retrieval_check.py) · [More notes](https://umangvijay.github.io/ml-Projects/showcase/#journal)

**Why did a status check hang?** AgentOS tried to acquire a lock it already held. I [fixed the deadlock and added a regression test](https://github.com/umangvijay/AgentOS-an-Automation-tool/pull/1) that fails if the check takes too long.

## <img src="./assets/credentials.svg" width="18" alt=""> Professional certifications

<table align="center">
  <tr>
    <td align="center" valign="top" width="387">
      <a href="https://www.credly.com/badges/43ba59d2-6ca8-444d-9648-1cf0db3f3140">
        <img src="https://images.credly.com/images/ec23e41a-0f32-4a98-9c00-28925621b281/blob" width="104" alt="Google Cloud · Generative AI Leader Certification"><br>
        <strong>Generative AI Leader</strong>
      </a><br>
      <sub>Google Cloud</sub>
    </td>
    <td align="center" valign="top" width="387">
      <a href="https://www.credly.com/badges/ff7f4987-b52e-46d0-a56c-436039389c31">
        <img src="https://images.credly.com/size/680x680/images/08096465-cbfc-4c3e-93e5-93c5aa61f23e/image.png" width="104" alt="Google Cloud · Associate Cloud Engineer Certification"><br>
        <strong>Associate Cloud Engineer</strong>
      </a><br>
      <sub>Google Cloud</sub>
    </td>
  </tr>
</table>

<table align="center">
  <tr>
    <td align="center" valign="top" width="258">
      <a href="https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certification/fabric-data-engineer-associate?tab=credentials-tab">
        <img src="https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-associate-badge.svg" width="86" alt="Microsoft Certified: Fabric Data Engineer Associate"><br>
        <strong>Fabric Data Engineer Associate</strong>
      </a><br>
      <sub>Microsoft Certified</sub>
    </td>
    <td align="center" valign="top" width="258">
      <a href="https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certification/developing-ai-enabled-database-solutions?tab=credentials-tab">
        <img src="https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-associate-badge.svg" width="86" alt="Microsoft Certified: SQL AI Developer Associate"><br>
        <strong>SQL AI Developer Associate</strong>
      </a><br>
      <sub>Microsoft Certified</sub>
    </td>
    <td align="center" valign="top" width="258">
      <a href="https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certification/fabric-analytics-engineer-associate?tab=credentials-tab">
        <img src="https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-associate-badge.svg" width="86" alt="Microsoft Certified: Fabric Analytics Engineer Associate"><br>
        <strong>Fabric Analytics Engineer Associate</strong>
      </a><br>
      <sub>Microsoft Certified</sub>
    </td>
  </tr>
</table>

<p align="center"><sub><a href="https://learn.microsoft.com/en-us/users/umangvijay-3877/credentials/certifications?tab=credentials-tab">Microsoft Learn credentials</a> · Individual records may require sign-in.</sub></p>
