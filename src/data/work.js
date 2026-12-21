const github = (name) => "https://github.com/shivnarainms22/" + name;
const infra = "AI Infrastructure";
const agents = "Agentic AI";
const ml = "ML Research";
const swe = "Software Engineering";
const robotics = "Robotics";
const interactive = "Interactive";
export const categories = ["All", agents, infra, ml, robotics, swe, interactive];

export const featured = [
  {
    id: "cuda-engine", title: "Cuda-Engine", categories: [infra, agents],
    summary: "I built a tool that turns a PyTorch reference and a plain-English description into an installable CUDA kernel. It checks the output again at the exact input size used to measure speed.",
    result: "All 30 kernels passed the original release tests. The tool also passed 12 of 12 tasks on a KernelBench subset.",
    tags: "CUDA · PyTorch · Nsight",
    links: { PyPI: "https://pypi.org/project/cuda-engine/", GitHub: github("Cuda-Engine") },
    chart: "Kernel speedup on A100", caption: "Relative to the fastest tested torch.compile mode",
    rows: [["Internal median", 1.04], ["softmax_lastdim", 1.33], ["cumulative_max", 1.45], ["masked_mean", 2.6], ["topk_fp32", 12.5]], unit: "×",
    details: [
      "The agent generates a kernel, checks it against the PyTorch reference, then uses Nsight profiles to guide repairs. It rechecks correctness at the benchmark shape before export.",
      "The median gain across the original 30 kernels was 1.04×. The 12.5× result was specific to topk_fp32, where the baseline used a slow sort. Several memory-bound operations tied the baseline."
    ]
  },
  {
    id: "rankflow", title: "RankFlow", categories: [infra, swe, ml],
    summary: "I built a recommendation service that updates its picks as a shopper clicks, adds items to a cart or places an order.",
    result: "The default heuristic served reads at 7.41 ms p95 during a 30-minute local test at 175 operations per second.",
    tags: "Go · Kafka · Redis · LightGBM · FAISS",
    caption: "Fieldwork storefront · 20-product demo with category scoring",
    details: [
      "The storefront uses a simple category score. The separate OTTO experiment uses a Python ranking service over gRPC. Kafka consumers cache recent session activity and archive events to Parquet.",
      "On 14,376 eligible held-out OTTO sessions, LightGBM reranking raised weighted Recall@20 from 56.80% to 57.21%. The paired 95% interval for the gain was +0.05 to +0.76 percentage points.",
      "The system missed its 500 operations per second target in short trials. The 30-minute test at 175 operations per second ran on one laptop.",
      "I also tested a model rollback on one local replica. After restoring the original model, all 18 reference lists matched and all five test sessions retained their history."
    ]
  },
  {
    id: "settle", title: "Settle", categories: [agents, swe],
    summary: "I built an agent that follows up on overdue invoices and matches payments. A separate policy engine checks every proposed action before money moves.",
    result: "With customer memory enabled, human interventions fell from 15 to 5 in a three-month simulation.",
    tags: "Python · Claude · FastAPI · SQLite",
    links: { GitHub: github("Settle") },
    caption: "One simulation · 238 items without memory, 227 with memory",
    details: [
      "I tested what would happen if the agent itself were compromised. Even when a replacement agent requested a bank detail change, the policy engine blocked it. A separate verifier reconstructs invoice and ledger state from the audit log.",
      "I ran the same simulated 12-customer business with and without memory. Earlier decisions changed the workload. Forecast error (WAPE) fell from 62.0% to 32.4%, while action accuracy went from 99.16% to 99.12%."
    ]
  },
  {
    id: "continuity", title: "Continuity", categories: [agents, swe],
    summary: "An incident investigator for streaming video. It identifies affected viewers and links each impact estimate to the SQL behind it.",
    result: "Across 63.8 million synthetic playback events, the agent identified the affected viewers in all three planted incidents. A faster rules-based system found two.",
    tags: "Gemini · ClickHouse · MCP · Cloud Run",
    links: { GitHub: github("Continuity") },
    caption: "Continuity · Incident brief from synthetic playback data",
    details: [
      "Gemini chooses which audience segment to investigate. ClickHouse computes the metrics. Both systems correctly ignored a traffic spike that looked like an incident.",
      "Both identified the cause in two of three incidents. The rules took 9–11 seconds per investigation. The agent took 40–100 seconds, a substantial cost for one extra correct localization in this small test."
    ]
  },
  {
    id: "tinylm", title: "TinyLM", categories: [ml, infra],
    summary: "I trained a 275M-parameter language model from scratch on 8 billion unique tokens. I ran four experiments to separate the effects of the attention mechanism and optimizer.",
    result: "Replacing repeated training data with unique tokens improved the average score by 3.97 points. Changing attention and optimizer together gained 1.52 points.",
    tags: "PyTorch · Muon · SLURM · A100",
    links: { Model: "https://huggingface.co/Shiv-22/tinylm", GitHub: github("TinyLM"), Checkpoints: "https://huggingface.co/Shiv-22/tinylm-checkpoints-v2" },
    caption: "Four benchmarks · single-seed comparisons",
    details: [
      "I compared multi-head attention with multi-head latent attention (MLA), each trained with AdamW and Muon. I averaged scores on HellaSwag, ARC-Easy, LAMBADA and Winogrande.",
      "In a separate experiment, I instruction-tuned the model on SmolTalk for 20,000 steps. It learned to follow chat instructions, but ARC-Easy accuracy fell by 2.5 percentage points. Distilling from TinyLlama-1.1B also produced no clear reasoning gain."
    ]
  }
];

export const research = [
  {
    id: "wmodel", title: "WModel", categories: [ml], summary: "I built a benchmark for eight ways to detect when a world model’s predictions go wrong. I replayed identical actions in the model and the simulator to label failures.",
    result: "A simple detector trained on those labels beat the alternatives on all 10 DeepMind Control tasks, with a median AUROC gain of 0.111.",
    details: [
      "I compared detectors at matched cost and checked how sensitive the results were to fitting choices. The win held across all tested choices on 9 of 10 tasks.",
      "The full comparison used one seed per task. I repeated four core tasks with three seeds. I also measured lift because a high AUROC can still leave most alerts wrong when failures are rare."
    ],
    links: { Findings: github("WModel/blob/main/FINDINGS.md"), GitHub: github("WModel") }
  },
  {
    id: "decision-1", title: "decision-1", categories: [ml], summary: "For a two-person study of logical consistency, I built the evaluation pipeline and tested whether a larger encoder would improve accuracy.",
    result: "It didn’t. That result helped us switch to reading each option alongside the question. Our 69M model had zero rule violations or option-order flips across 74,218 held-out rows.",
    details: [
      "I used paired bootstrap intervals to compare models. Giving each of seven areas equal weight put our model close to Vega 4B. Giving every row equal weight favored Vega 4B, 62.3% to 56.8%.",
      "We evaluated two model versions on this test set. The release model was the second."
    ],
  },
  {
    id: "diffmamba", title: "DiffMamba", categories: [ml, infra], summary: "I trained Mamba and Transformer denoisers for masked diffusion language modeling, matching model size and training budget.",
    result: "At 32K tokens, the 130M-class Mamba model ran 3.12× faster. Tuning its learning rate closed 43% of the perplexity gap, but the Transformer still led.",
    details: [
      "I tested two model sizes and checked whether the speed advantage at long context came at a cost in prediction quality. At the larger scale, tuned Mamba reached 79.26 validation perplexity versus 70.45 for the Transformer.",
      "In a follow-up, I fine-tuned a multimodal model for visual question answering. On 200 held-out questions it scored 26.5% with the right images and 28.5% with shuffled images. The score alone hid how little the answers depended on the images."
    ],
    links: { Report: github("DiffMamba/blob/master/DiffMamba_Report.md"), GitHub: github("DiffMamba") }
  }
];

export const workbench = {
    id: "workbench", title: "Workbench", categories: [agents, swe],
    summary: "Our team built a research tool that maps lung cancer mutations to biological pathways in Neo4j. Researchers can select a node and ask how it connects to the rest of the graph.",
    result: "Most Technical Hack · UC Berkeley AI Hackathon",
    links: { GitHub: github("Workbench") }
};

export const collection = [
  { title: "RoboBlast Eval", categories: [agents, swe], summary: "A deterministic grader checks whether a coding agent can rebuild a missing Godot game mechanic from a behavior specification.",
    links: { Writeup: "https://shivnarainms22.github.io/Roboblast-Eval/writeup.html", GitHub: github("Roboblast-Eval") } },
  { title: "CUDA Vector Search", categories: [infra], summary: "Four CUDA kernels for nearest-neighbor search. On an A100, coalesced memory access cut SIFT1M batch time from 142 ms to 86 ms. The CPU baseline took 21.4 s.", links: { GitHub: github("Vector-Search-Engine") } },
  { title: "Phi", categories: [robotics, ml], summary: "Vision-based pick-and-place for the SO-101 arm. I tested how lighting, textures and servo stiffness affect a learned policy in MuJoCo simulation." },
  { title: "Research Agent", categories: [agents], summary: "A literature review agent that proposes experiments, runs approved jobs and turns results into reports.", links: { GitHub: github("Research-Agent") } },
];

export const archive = [
  { title: "E-Bookstore", categories: [swe], summary: "A full-stack bookstore with shopping carts, Stripe checkout, server-side payment verification and an admin dashboard.", links: { GitHub: github("E-Bookstore") } },
  {
    title: "TwinMind", categories: [swe, agents],
    summary: "A real-time meeting assistant with separate audio streams for each side of the call. The demo requires your own Groq API key.",
    links: { "Live demo": "https://twin-mind-s6wq.vercel.app/", GitHub: github("TM-Pro") }
  },
  { title: "ResumeForge", categories: [swe], summary: "A full-stack editor for tailoring a LaTeX résumé to a job description.", links: { GitHub: github("Resume-Forge") } },
  { title: "StockX", categories: [swe], summary: "A desktop research tool for backtesting stock strategies and exploring portfolio risk.", links: { GitHub: github("StockX") } }
];
export const sites = [
  {
    id: "ml-quest", title: "ML Quest", categories: [interactive], image: "quest.jpg",
    summary: "Experiment with models in your browser across 122 lessons, 18 sandboxes and 15 learning worlds.",
    action: "Play ML Quest", url: "https://ml-quest.vercel.app/"
  },
  {
    id: "ai-pipeline", title: "The Frontier Stack", categories: [interactive], image: "atlas.jpg",
    summary: "Follow the AI pipeline from raw materials and chip fabrication through training, inference and operations.",
    action: "Explore the stack", url: "https://frontier-stack-atlas.vercel.app/"
  }
];
