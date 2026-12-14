export const BLOG_POSTS = [
  {
    slug: "rag-evaluation-beyond-retrieval",
    title: "RAG evaluation starts before the answer",
    summary:
      "A practical way to find out whether a retrieval system is failing at search, context, or generation—before users lose trust.",
    category: "Applied AI",
    publishedAt: "December 14, 2026",
    readTime: "4 min read",
    intro:
      "A fluent answer can hide a broken retrieval pipeline. To improve a RAG system reliably, evaluate each stage separately instead of scoring only the final response.",
    sections: [
      {
        heading: "Treat the pipeline as separate questions",
        paragraphs: [
          "A RAG response depends on a chain of decisions: how documents are split, which chunks are retrieved, how they are ranked, what context reaches the model, and how the model uses it. A single end-to-end score tells you that something changed, but rarely tells you what to fix.",
          "Start with a small, representative set of real questions. For each one, keep the expected source documents and the key facts a useful answer should contain. This becomes a repeatable baseline—not a claim that one metric can capture answer quality.",
        ],
      },
      {
        heading: "Measure retrieval and generation independently",
        paragraphs: [
          "For retrieval, check whether the expected evidence appears in the top results and whether irrelevant chunks crowd it out. Recall@k can show if useful evidence is missing; precision-oriented checks help reveal noisy context. Inspect the actual chunks too: scores alone do not explain confusing boundaries or missing metadata.",
          "For generation, evaluate whether the answer is supported by the supplied context, answers the question, and admits when evidence is insufficient. Use automated graders to triage larger runs, then review a sample by hand. Keep evaluation prompts and model versions with the results so comparisons stay meaningful.",
        ],
      },
      {
        heading: "Make every change earn its way into production",
        paragraphs: [
          "Run the same dataset before and after changes to chunking, embeddings, filters, reranking, or prompts. Track regressions by question type and tenant, not just an overall average. A gain in one slice can conceal a serious failure in another.",
          "The most useful evaluation loop is modest and continuous: collect reviewed failures, add them to the dataset, run checks in CI or before release, and inspect uncertain cases. That turns RAG quality from a demo impression into an engineering signal.",
        ],
      },
    ],
  },
  {
    slug: "mcp-tooling-least-privilege",
    title: "Safer AI tools start with smaller permissions",
    summary:
      "As assistants gain access to APIs and internal systems, tool design and authorization matter as much as the model.",
    category: "AI Engineering",
    publishedAt: "December 14, 2026",
    readTime: "4 min read",
    intro:
      "Connecting an AI assistant to a tool is not just an integration task. It creates a new path from natural-language input to real system actions, so permissions and boundaries should be designed deliberately.",
    sections: [
      {
        heading: "Make tools narrow and explicit",
        paragraphs: [
          "Prefer a small operation such as “look up an order” over a general-purpose tool that can query arbitrary records. Narrow inputs make it easier to validate requests, apply authorization, audit use, and explain what the assistant is allowed to do.",
          "The model should not be the authority on who can access a resource. Enforce identity, tenant scope, and permission checks in the tool service for every call, just as you would for a human-facing API.",
        ],
      },
      {
        heading: "Separate reading from changing",
        paragraphs: [
          "Read-only operations are easier to reason about than actions with side effects. Keep writes behind explicit, well-typed operations, validate their arguments, and require confirmation for consequential or irreversible actions.",
          "Treat tool output as untrusted input. It may contain user-generated text or instructions that should not override system policy. Return only the fields needed for the task, and avoid passing secrets or broad data dumps into model context.",
        ],
      },
      {
        heading: "Build for visibility and failure",
        paragraphs: [
          "Log which principal initiated a request, which tool ran, the authorized resource scope, and whether the operation succeeded. Redact sensitive values, set timeouts, and make retries safe for operations that can be repeated.",
          "A useful tool integration is not one that can do everything. It is one with clear permissions, observable behavior, predictable errors, and a safe path when the model or an upstream service gets it wrong.",
        ],
      },
    ],
  },
  {
    slug: "reliable-ai-agents",
    title: "From agent demo to dependable system",
    summary:
      "The production challenge is not making an agent take more steps; it is making its behavior bounded, observable, and recoverable.",
    category: "Systems Design",
    publishedAt: "December 14, 2026",
    readTime: "4 min read",
    intro:
      "A compelling agent demo proves that a model can use tools. A dependable system proves that the workflow remains useful when tools time out, outputs are incomplete, or the model is uncertain.",
    sections: [
      {
        heading: "Use a workflow when a workflow is enough",
        paragraphs: [
          "Not every multi-step task needs an autonomous loop. If the steps and decision points are known, an explicit workflow is usually easier to test, budget, and explain. Reserve open-ended planning for tasks where the next step genuinely depends on new information.",
          "Define the agent's job in terms of permitted actions, completion criteria, and stop conditions. Bound tool calls, elapsed time, and retries so a confusing request cannot turn into an expensive or endless run.",
        ],
      },
      {
        heading: "Make state and decisions inspectable",
        paragraphs: [
          "Record the inputs, tool calls, outputs, and final outcome with correlation IDs. Keep enough trace data to reproduce a failure without storing unnecessary sensitive content. Track practical signals such as task success, escalation rate, latency, and cost.",
          "Evaluate workflows against a set of representative tasks, including ambiguous requests and tool failures. A small regression set can catch changes in routing or prompting before they affect users.",
        ],
      },
      {
        heading: "Design a graceful handoff",
        paragraphs: [
          "Tools need timeouts and clear error responses. The orchestration layer should distinguish a recoverable failure from a missing permission or invalid request, and avoid blindly retrying actions that may already have succeeded.",
          "When the system cannot complete a task confidently, it should say what it could verify and what needs a human decision. In production, a predictable handoff is often more valuable than one more attempt at a polished answer.",
        ],
      },
    ],
  },
];
