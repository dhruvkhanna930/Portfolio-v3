export type ExperienceProps = {
  company: string;
  role: string;
  dates: string;
  summary: string;
  highlights: string[];
  accent: string;
  current?: boolean;
};

export const experienceDetails: ExperienceProps[] = [
  {
    company: "Morgan Stanley",
    role: "Technology Analyst",
    dates: "August 2026 — Present",
    summary:
      "Building multi-agent AI systems for Margin workflows and business-facing financial explanations.",
    highlights: [
      "Architected a DeepAgents orchestration layer that routes margin queries to specialised agents.",
      "Delivered Claude Enterprise skills with retrieved business context for grounded, explainable answers.",
      "Built LLM-as-judge regression suites and end-to-end tracing; cut tokens per call by 31.7%.",
    ],
    accent: "#8db8ff",
    current: true,
  },
  {
    company: "Morgan Stanley",
    role: "Technology Spring Analyst",
    dates: "January 2026 — July 2026",
    summary:
      "Developed a stateful LangGraph pipeline for auditable, low-latency Margin analysis.",
    highlights: [
      "Replaced a linear chain with conditional multi-step reasoning, delivering account analysis in under 20 seconds.",
      "Added an interrupt-and-resume review flow for front-office edits with full audit trails.",
      "Combined model routing, scheduled caching, and evaluation; improved accuracy 30%+ and reduced regressions 40%.",
    ],
    accent: "#8db8ff",
  },
  {
    company: "Morgan Stanley",
    role: "Technology Summer Analyst Intern",
    dates: "May 2025 — July 2025",
    summary:
      "Automated Risk Margin commentary across large financial datasets with a compliant AI agent.",
    highlights: [
      "Built a FastAPI and LangChain agent with 8+ tools, scaling to 1M+ records per session.",
      "Implemented Kerberos-authenticated Sybase access and PII-masking controls for sensitive data.",
      "Created batch and global aggregation for daily key-driver summaries, reducing LLM work at scale.",
    ],
    accent: "#8db8ff",
  },
  {
    company: "Finexos",
    role: "Software Developer",
    dates: "October 2024 — March 2025",
    summary:
      "Built product features and automation for a growing software team.",
    highlights: [
      "Led development of the company website with Django and React.",
      "Automated workflows in Python and coordinated a four-person Agile team.",
      "Helped deploy Finexos School software to 10+ schools.",
    ],
    accent: "#b9e4c9",
  },
  {
    company: "New Stance",
    role: "Python Developer Intern",
    dates: "February 2024 — March 2024",
    summary:
      "Built backend features for influencer analytics and creator operations.",
    highlights: [
      "Developed a Django and PostgreSQL dashboard for a 5K+ user base.",
      "Created REST APIs and automated recurring tasks with Selenium.",
    ],
    accent: "#f2c27b",
  },
];
