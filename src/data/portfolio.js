export const profile = {
  heroSubtitle: "AI Engineer • Research Systems • GPU & Robotics",
  heroTitle: ["Shivnarain", "Sarin"],
  heroDescription:
    "I build AI systems end to end: CUDA kernels, language models trained from scratch, autonomous agents, and the measurement harnesses that prove whether any of it actually works.",
  about: [
    "I am an MS in Artificial Intelligence student at Northeastern University working across the full depth of the stack: GPU kernels and training runs at one end, robot policies, agentic products, and real interfaces at the other.",
    "The thread through all of it is measurement. I care less about the demo than about whether the number survives scrutiny, so most of my work ships with the baseline pinned honestly, the negative results kept in, and the parts that were never verified written down.",
  ],
  focusAreas: [
    "Agentic AI systems",
    "GPU & kernel engineering",
    "Evaluation & benchmarking",
  ],
  openTo:
    "Open to AI engineer, research engineer, and applied ML roles where systems depth and honest evaluation matter as much as model quality.",
};

export const projects = [
  {
    title: "Cuda-Engine",
    desc: "Plain English plus a PyTorch reference in, a verified and benchmarked CUDA kernel out, packaged as an installable module that composes inside a torch.compile graph. Published on PyPI.",
    highlights: [
      "A five-stage LLM agent loop (interview → codegen → correctness gate → Nsight-driven perf repair → polish), provider-pluggable across Claude, OpenAI, and Gemini with per-stage model routing.",
      "The measurement harness is built to catch its own false positives: correctness is re-verified at the shape the kernel was timed at, and the baseline is torch.compile's fastest mode, not its first. 30/30 on the internal suite and 12/12 on a KernelBench subset on an A100; topk_fp32 hits 12.5×, and the bandwidth-bound ops that sit at parity are reported as parity.",
      "Every exported package ships a VERIFICATION.md stating what was checked and what was not, and export refuses any run whose correctness gate failed.",
    ],
    tags: ["Python", "CUDA", "Nsight", "torch.compile", "Claude API", "PyPI"],
    links: [
      { label: "PyPI", url: "https://pypi.org/project/cuda-engine/" },
      { label: "GitHub", url: "https://github.com/shivnarainms22/Cuda-Engine" },
    ],
  },
  {
    title: "Drone Ranger",
    desc: "The simulation, flight-control, navigation, and perception backbone of an autonomous drone that finds deer and moves them on: PX4 offboard flight, an A* planner that maps obstacles from a depth camera, detection-to-GPS localization, and a static-camera checkpoint network, carried from Isaac Sim toward a real Holybro X500 with a Jetson and OAK-D.",
    highlights: [
      "A* planner flying around obstacles mapped live from emulated OAK-D depth, on real PX4 SITL in Isaac: all four static courses arrive, the tree course 4 of 4 with 1.63 to 2.08 m minimum clearance. The first flights with moving pillars arrived 3 of 3, reported as arrivals, not yet as proven avoidance.",
      "Static-camera localization from the ground plane rather than apparent size: 0.08 to 0.22 m on a deer mesh at 15 to 25 m, 13 to 61× better than size-based ranging, with a 2.42 mrad median ray error measured against the drone's true flight path.",
      "Full supervised patrol, confirm, approach, and deter cycle completed in sim twice on each camera, holding an 8 m standoff at 7.997 m in the latest control run, while a patrol-only negative control saw zero fixes. The target does not react, so this validates the decision logic, not deterrence.",
      "Detector chosen at the pixel sizes the system will actually see: MegaDetector V6 beats COCO YOLOv8n at every rescaled deer height (0.61 against 0.29 recall at 30 to 40 m), and its ONNX export matches the PyTorch weights on 40 of 40 detections. Real-drone readiness tooling is built; no planner flight on hardware yet.",
    ],
    tags: ["Isaac Sim", "PX4 SITL", "ROS 2", "A*", "MegaDetector", "OAK-D"],
    links: [],
    note: "Private repository",
  },
  {
    title: "Phi",
    desc: "Vision-based pick-and-place for the SO-101 robot arm, built toward sim-to-real: a MuJoCo environment, a scripted privileged teacher generating demonstrations as cluster array jobs, chunked behaviour cloning with DAgger, and a LeRobot runner for the physical arm.",
    highlights: [
      "Isolated the real bottleneck: on the same 20k demonstrations, the small CNN encoder stayed flat (49 to 54 nominal, 3 under fully held-out visuals) while a ResNet-18 with spatial softmax reached 53 to 75 nominal and 27 to 32, across two seeds of 100 episodes on held-out objects.",
      "Stress-tested the chosen checkpoint: 73 across the whole workspace against the scripted teacher's 95, 69 to 77 under lighting, colour, and texture shifts (46 on held-out textures), 75 with a 5-step action delay, and 81 under a system-identified STS3215 servo model. Its sibling seed scores 53, so the recipe's mean of 64 is reported beside the best.",
      "Modelling the real servo reversed a decision: end-effector actions led in sim but fell behind once the identified servo stiffness was modelled (about 9.3 N·m/rad against 998 in the stock model), because grasps miss under soft tracking. They were rejected, as were extra DAgger rounds that cost 18 points under the same servo model.",
      "Ships to the arm behind a shadow mode and safety layer, with policy inference within 48 ms per 4-step chunk on a laptop CPU against a 138 ms budget. Validated in simulation; a real-arm run is not yet shown.",
    ],
    tags: ["MuJoCo", "PyTorch", "Behaviour cloning", "DAgger", "LeRobot", "SLURM"],
    links: [],
    note: "Private repository",
  },
  {
    title: "Settle",
    desc: "Autonomous accounts-receivable agent that chases overdue invoices, works out why they are late, applies incoming cash, and books it to the ledger across billing, CRM, email, and the bank feed, remembering how each customer pays so it needs a human less every month.",
    highlights: [
      "Guardrails enforced in code, not prompts: a policy engine runs after the agent decides and assigns every action a tier from autonomous to blocked, and a test swaps in a fully compromised agent to prove fraud, prompt injection, and bank-detail changes still never execute.",
      "Memory measured by ablation on a simulated 12-customer company over 3 months, scored against hidden ground truth: human touches fall from 15 to 5, escalation precision rises from 33% to 80%, and cash forecast error falls from 62% to 32%, with zero unsafe actions in either arm. Fused retrieval with reranking lifts recall@5 from 0.688 to 0.875.",
      "Every run is verifiable: hash-chained audit events, the exact model input stored with each decision, a verifier that re-derives the run through nine independent checks, and recorded-call replay that reproduces the same audit-chain head offline.",
    ],
    tags: ["Python", "Claude API", "FastAPI", "SQLite", "React", "Docker"],
    links: [
      { label: "GitHub", url: "https://github.com/shivnarainms22/Settle" },
    ],
    note: "Cal Hacks 13.0",
  },
  {
    title: "Workbench",
    desc: "A graph-grounded LLM reasoning system for lung adenocarcinoma, built at Cal Hacks, where it won Most Technical Hack. Upload a tumor mutation profile, watch it map onto a biological pathway graph, and ask an agent intervention questions. It answers by traversing a Neo4j knowledge graph and citing the exact subgraph it reasoned over.",
    highlights: [
      "Built the agentic core from scratch: the planner that turns a question into Cypher, the read-only execution layer, the reasoner that writes a mechanistic report with an intervention verdict, and the orchestrator tying them together. The planner is grounded in the graph as actually loaded, so the model cannot cite entities it never retrieved.",
      "Wrote the drug-routing module that returns variant-specific targeted therapies and hands uncovered variants to the ML fallback classifier, the Neo4j transport over the HTTP Query API on port 443 so it works behind networks that block Bolt, the reasoning subgraph rendered beside every answer, and most of the backend test suite.",
      "Took it to production on split Vercel and Render deployment, with chat stop, retry, and persistent history backed by agent memory, and node selection given precedence over the background profile so the agent reasons about what the user actually clicked.",
    ],
    tags: ["FastAPI", "Neo4j", "GraphRAG", "Claude API", "scikit-learn", "React"],
    links: [
      { label: "Live", url: "https://frontend-tan-two-ho66t3rmdo.vercel.app" },
      { label: "GitHub", url: "https://github.com/shivnarainms22/Workbench" },
    ],
    note: "Cal Hacks · Most Technical Hack winner · team of 4",
  },
  {
    title: "Continuity",
    desc: "Agentic incident investigation for streaming video: it detects a quality-of-experience regression in playback telemetry, isolates the affected audience slice, works out which change caused it, and quantifies the churn and revenue at risk, in a brief where every number links to the SQL that produced it.",
    highlights: [
      "Gemini decides what to investigate; ClickHouse computes every number, reached at runtime through the official MCP server. Measured deployed on Cloud Run against 63.8M events in ClickHouse Cloud, where queries account for 0.2 s of a 40 to 100 s investigation.",
      "Benchmarked against a strong deterministic walker rather than a strawman: the agent localises the blast radius exactly on 3 of 3 incidents against the walker's 2 of 3 and ties on attribution, while the walker wins clearly on speed at 9 to 11 s. Both halves are reported.",
      "On the one incident neither arm attributed, the agent marked the investigation unresolved and its impact figure low confidence, while the walker returned a wrong slice that understated revenue at risk by 87% with no uncertainty attached.",
    ],
    tags: ["Python", "Gemini", "ClickHouse", "MCP", "FastAPI", "Cloud Run"],
    links: [
      { label: "Demo", url: "https://youtu.be/xFN79wbc28M" },
      { label: "GitHub", url: "https://github.com/shivnarainms22/Continuity" },
    ],
    note: "Agentic Cinema hackathon · ClickHouse track",
  },
  {
    title: "RoboBlast Eval",
    desc: "A coding-agent evaluation task with a deterministic grader: one real feature, the grenade detonation, is cut from a Godot 4.6 game, an AI agent rebuilds it from a behavioural spec alone, and a reproducible verifier scores the result out of 100.",
    highlights: [
      "Sealed the task so the answer was unreachable: each Claude Code rollout ran in a depth-1 sandbox with no remotes, no verifier, and shell and web access disabled, and each run's diff is kept verbatim as one commit on the ablated branch.",
      "The grader caught two defects that look fine in live play: two of three runs crash when damage reaches destroyed-crate debris, and all three explosions swell over 12 to 16 frames where the original peaks in 1. Runs scored 55, 55, and 90.",
      "Grades the error, not the accident: a crashing run forfeits the damage score even though its measured damage was perfect, and both numbers are recorded so nothing is hidden.",
    ],
    tags: ["Godot 4.6", "GDScript", "Claude Code", "Agent evals"],
    links: [
      { label: "Writeup", url: "https://shivnarainms22.github.io/Roboblast-Eval/writeup.html" },
      { label: "GitHub", url: "https://github.com/shivnarainms22/Roboblast-Eval" },
    ],
    note: "Built on GDQuest's open-source RoboBlast demo",
  },
  {
    title: "CUDA Vector Search Engine",
    desc: "GPU nearest-neighbor search written from scratch: four CUDA kernels, each adding exactly one optimization over the last, benchmarked on SIFT1M on an A100.",
    highlights: [
      "250× over the CPU baseline at 100% recall@10 (21.4 s → 86 ms at N=1M, D=128, K=10), from a column-major database layout giving stride-1 coalesced warp access.",
      "Reported the optimizations that didn't pay and why: shared-memory caching is neutral because the 512-byte query already fits in L1, and the fused warp top-K is 5× slower at K=10 because it trades one pass plus a sort for K passes over N.",
    ],
    tags: ["CUDA", "C++", "pybind11", "CMake", "A100"],
    links: [
      { label: "GitHub", url: "https://github.com/shivnarainms22/Vector-Search-Engine" },
    ],
  },
  {
    title: "Research Agent",
    desc: "Autonomous research system that discovers papers, analyzes them with AI, proposes experiments, runs approved evaluations in Docker or Modal, and writes weekly reports, closing the loop from literature review to empirical result.",
    highlights: [
      "Connected ingestion, synthesis, experiment execution, retrieval, and reporting into one continuous loop.",
      "Guarded experiment execution with sandboxed containers, statistical analysis of results, and human approval gates before anything runs.",
    ],
    tags: ["Python", "Claude API", "ChromaDB", "Docker", "Modal", "Streamlit"],
    links: [
      { label: "GitHub", url: "https://github.com/shivnarainms22/Research-Agent" },
    ],
  },
  {
    title: "More Work",
    desc: "Smaller products and earlier projects across agents, finance, developer tooling, and reinforcement learning.",
    highlights: [
      "SOP Claims Agent: an insurance support agent where a deterministic state machine owns the workflow and Claude only extracts and phrases, so the model can never choose what data to read or relax a gate.",
      "StockX: desktop AI stock-analysis agent with lookahead-safe backtesting, Markowitz optimization, VaR and stress tests, and a probit recession model fit on live FRED data.",
      "ResumeForge: full-stack resume tailoring across React 19, FastAPI, PostgreSQL, and LaTeX that rewrites bullets toward a job description without fabricating claims.",
      "TwinMind Pro: real-time meeting copilot that transcribes both sides of a browser call as separate streams and surfaces suggestions during the conversation.",
      "Forge: property-based verification and safe auto-repair for LLM-generated Python, gated on introducing no new diagnostics.",
      "Tetris RL Agent: GPU-accelerated DQN with custom reward shaping and GA-optimized features.",
    ],
    tags: [],
    links: [
      { label: "SOP Agent", url: "https://goaly-sop.onrender.com" },
      { label: "StockX", url: "https://github.com/shivnarainms22/StockX" },
      { label: "ResumeForge", url: "https://github.com/shivnarainms22/Resume-Forge" },
      { label: "TwinMind", url: "https://twin-mind-s6wq.vercel.app/" },
    ],
  },
];

export const research = [
  {
    title: "TinyLM",
    kindLabel: "Original work · 275M LM from scratch",
    desc:
      "A 275M-parameter language model built and trained from scratch with Multi-head Latent Attention (for KV-cache compression) and the Muon optimizer, benchmarked end-to-end against TinyLlama-1.1B.",
    highlights: [
      "Designed and ran a four-way ablation (MLA/MHA × Muon/AdamW) on Northeastern's A100 cluster, training on 8B tokens of FineWeb-Edu and evaluating on HellaSwag, ARC-Easy, LAMBADA, and Winogrande, with a pre-registered, falsifiable hypothesis and every result reported unedited.",
      "Headline finding: training-data quality dominates architecture at this scale. Fixing a data bug alone was worth +3.97 average points, roughly 2.6× the full architecture-and-optimizer gain of +1.52, with the best arm (MLA + Muon) landing within 4.5 points of TinyLlama-1.1B on ARC-Easy (51.2% against 55.7%) at roughly a quarter of the parameters.",
    ],
    tags: ["Python", "PyTorch", "MLA", "Muon", "lm-eval", "HuggingFace"],
    links: [
      { label: "Model", url: "https://huggingface.co/Shiv-22/tinylm" },
      { label: "Checkpoints", url: "https://huggingface.co/Shiv-22/tinylm-checkpoints-v2" },
      { label: "WandB", url: "https://wandb.ai/shivnarainms22-northeastern-university/tinylm/runs/dig7xsqf" },
      { label: "GitHub", url: "https://github.com/shivnarainms22/TinyLM" },
    ],
  },
  {
    title: "WModel",
    kindLabel: "Original work · head-to-head benchmark",
    desc:
      "Eight methods for detecting when a world model's imagined rollout has gone wrong appeared within roughly six months of 2026, each evaluated on its own setup and never against each other. This is the head-to-head: cost-matched, with objective divergence labels taken by stepping the real simulator alongside the imagined rollout under the same actions.",
    highlights: [
      "Headline: a 0.01-cost supervised detector beats every published-style method on 10 of 10 DeepMind Control tasks, median +0.111 AUROC, including beating a 5-member ensemble at 1/96,500th its attributable cost. The field stays unsupervised to avoid annotation cost, but a simulator supplies those labels for free.",
      "Two findings that only surfaced because the harness was built to look for them: reporting each detector at its own best threshold is not a comparison (ensemble disagreement reads 0.7984 at its best cell and 0.5204 at a score-blind paired operating point), and failing to step-normalise destroys ≥40% of the standard validation signal in 8 of 50 detector-task pairs, with 4 sign flips.",
      "Written up with two failed hypotheses kept in, and the limits stated: best lift anywhere is 3.3×, so a passing AUROC gate can still mean a near-worthless detector on a rare-positive problem.",
    ],
    tags: ["Python", "PyTorch", "DeepMind Control", "Conformal prediction", "AUROC / lift"],
    links: [
      { label: "Findings", url: "https://github.com/shivnarainms22/WModel/blob/main/FINDINGS.md" },
      { label: "Post", url: "https://github.com/shivnarainms22/WModel/blob/main/POST.md" },
      { label: "GitHub", url: "https://github.com/shivnarainms22/WModel" },
    ],
  },
  {
    title: "decision-1",
    kindLabel: "Team study · logically consistent decisions",
    desc:
      "A 69M model built so its answers can be combined with exact logic (AND, OR, NOT, if-then) without contradicting each other, as answers to separately asked questions can. Scored against Vega 0.8B and 4B on a final test of 74,218 rows from datasets locked out of training, with its one extra look disclosed.",
    highlights: [
      "Built the extended evaluation suites and the cluster jobs that scored Vega and the team's model the same way over HTTP: judge swaps, abstention, none-or-both options, combined-logic questions, consistency under option shuffles and rewording, BFCL tool calls, and a 43-task benchmark, with group-bootstrap intervals and every run checked against frozen data fingerprints.",
      "Ran the larger-encoder experiment (Ettin 150M, 46,905 A100 steps) that tested whether capacity was the gap. It was not, which pointed the team to reading each option jointly with the text, the design the release model uses. Also wrote the Explorer job chains with checkpoint resume and Hub backup.",
      "Result: 0.0% rule breaks and 0.0% option-order flips against Vega's 30 to 47%, and accuracy level with Vega 4B at about 1/58 of its size when each of 7 areas counts equally (0.605 against 0.588), though Vega 4B leads when every row counts equally (0.623 against 0.568). Calibration on unseen data and the speed target were missed, and reported as missed.",
    ],
    tags: ["PyTorch", "Ettin encoder", "BFCL", "A100 / SLURM", "HuggingFace"],
    links: [],
    note: "Deep Learning course project · team of 2 · Private repository",
  },
  {
    title: "DiffMamba",
    kindLabel: "Reproduction & analysis study",
    desc:
      "An independent reproduction testing whether a bidirectional Mamba-2 denoiser can match a parameter-matched Transformer (DiT) inside the MDLM masked-diffusion framework, at 50 to 130M scale on academic HPC.",
    highlights: [
      "Trained matched models from scratch on OpenWebText across a two-seed stability check, a 50 to 130M scaling study, and a learning-rate fairness sweep, plus the full systems bring-up: CUDA and driver matching, source-built kernels, and SLURM job-chaining around an 8-hour wall limit.",
      "Honest mixed result: at matched compute the Transformer wins on quality (~20% validation perplexity; tuning BiMamba's learning rate closes ~43% of the gap but not all of it), yet the bidirectional Mamba-2 backbone runs ~3× faster at long context (3.12× at 32K tokens, linear against the Transformer's near-quadratic scaling), matching prior work where only a hybrid backbone recovers quality.",
    ],
    tags: ["PyTorch Lightning", "Mamba-2", "MDLM", "A100 / SLURM", "OpenWebText"],
    links: [
      { label: "Report", url: "https://github.com/shivnarainms22/DiffMamba/blob/master/DiffMamba_Report.md" },
      { label: "GitHub", url: "https://github.com/shivnarainms22/DiffMamba" },
      { label: "Checkpoints", url: "https://huggingface.co/Shiv-22/diffmamba-checkpoints" },
    ],
  },
];

export const skillGroups = [
  {
    title: "AI / ML",
    items: [
      "Python",
      "PyTorch",
      "PyTorch Lightning",
      "HuggingFace",
      "LLM agent loops",
      "Claude / Gemini APIs",
      "MCP",
      "GraphRAG / retrieval",
      "Behaviour cloning / DAgger",
      "lm-eval",
      "Agent evals",
      "Weights & Biases",
    ],
  },
  {
    title: "GPU / Kernels",
    items: [
      "CUDA",
      "Nsight Compute",
      "torch.compile",
      "pybind11",
      "CMake",
      "A100 / SLURM",
    ],
  },
  {
    title: "Robotics / Sim",
    items: ["Isaac Sim", "MuJoCo", "ROS 2 Humble / Jazzy", "PX4 SITL", "Pegasus Simulator", "LeRobot", "OAK-D / Jetson"],
  },
  {
    title: "Product",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "PyQt",
      "Tailwind CSS",
      "Web Audio APIs",
      "UX for AI tools",
    ],
  },
  {
    title: "Backend",
    items: [
      "Java",
      "Node.js",
      "FastAPI",
      "Spring Boot",
      "PostgreSQL",
      "Neo4j",
      "ClickHouse",
      "SQL / MySQL",
      "SQLAlchemy",
    ],
  },
  {
    title: "Infra",
    items: ["Docker", "AWS", "Cloud Run", "Modal", "Vercel", "Render"],
  },
];

export const experience = [
  {
    role: "Programmer Analyst Trainee",
    company: "Cognizant Technology Solutions",
    location: "Hyderabad, India",
    period: "Sep 2024 – Jun 2025",
    summary:
      "Worked on full-stack product delivery in an Agile environment across backend services, frontend implementation, testing, and release quality.",
    bullets: [
      "Built and shipped features using Java Spring Boot and React, integrating JavaScript, HTML/CSS, and SQL.",
      "Reduced API latency by 30% through profiling, backend cleanup, and better database interaction patterns.",
      "Improved release stability by increasing unit test coverage by 25% and contributing to peer code reviews.",
      "Collaborated with QA, design, and product stakeholders in a fast-paced cross-functional team.",
    ],
  },
];

export const leadership = [
  {
    title: "IEEE MEC Student Branch",
    role: "Volunteer",
    period: "2023–2024",
    bullets: [
      "Organized 2+ hackathons and multiple technical workshops for 100+ student participants.",
      "Managed end-to-end event logistics including scheduling, vendor coordination, and volunteer assignments.",
      "Coordinated industry-focused exhibitions with 5+ companies and 200+ attendees.",
    ],
  },
  {
    title: "EMF MEC",
    role: "Volunteer",
    period: "2022–2024",
    bullets: [
      "Supported planning and execution of workshops, exhibitions, and student events.",
      "Worked with interdisciplinary teams to create collaborative learning environments on campus.",
    ],
  },
  {
    title: "Seminar Presenter",
    role: "ML for Predictive Maintenance in Industry 4.0",
    period: "2024",
    bullets: [
      "Delivered a technical seminar translating machine learning research into practical industrial examples.",
      "Presented to a mixed-background student audience of 50+ and created supporting presentation materials.",
    ],
  },
];

export const interactiveBuilds = [
  {
    title: "AI Pipeline",
    desc: "Interactive field guide to the infrastructure, systems, and supply chain behind frontier AI.",
    url: "https://frontier-stack-atlas.vercel.app/",
  },
  {
    title: "ML Quest",
    desc: "Browser-based ML game: 100+ interactive lessons across 14 worlds, in-browser model playgrounds, XP and boss challenges, and spaced-repetition review.",
    url: "https://ml-quest.vercel.app/",
  },
];

export const education = [
  {
    degree: "Master of Science in Artificial Intelligence",
    school: "Northeastern University",
    period: "2025–2027",
  },
  {
    degree: "Bachelor of Technology in Electrical & Electronics Engineering",
    school: "APJ Abdul Kalam Technological University",
    period: "2020–2024",
  },
];

export const contactInfo = {
  email: "shivnarainms22@gmail.com",
  linkedin: "https://www.linkedin.com/in/shivnarain-sarin-3a5277269/",
  github: "https://github.com/shivnarainms22",
};

export const navItems = ["About", "Experience", "Research", "Projects", "Leadership", "Skills", "Education", "Contact"];
