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
    role: "Technology Analyst (SDE 1)",
    dates: "July 2026 — Present",
    summary: "Continuing at Morgan Stanley as a Technology Analyst.",
    highlights: [],
    accent: "#8db8ff",
    current: true,
  },
  {
    company: "Morgan Stanley",
    role: "Technology Spring Analyst Intern",
    dates: "January 2026 — July 2026",
    summary: "Joined Morgan Stanley for the January-to-July 2026 Spring internship.",
    highlights: [],
    accent: "#8db8ff",
  },
  {
    company: "Morgan Stanley",
    role: "Technology Summer Analyst Intern",
    dates: "May 2025 — July 2025",
    summary:
      "Worked on automation for financial risk workflows and the data systems behind them.",
    highlights: [
      "Built a GPT-4o agent with 9+ tools to automate risk-margin commentary.",
      "Developed PII-compliant data pipelines and influence-graph models.",
      "Optimized batch processing across large financial datasets.",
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
