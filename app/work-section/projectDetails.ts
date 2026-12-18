import type { StaticImageData } from "next/image";

export type ProjectProps = {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
  image: string | StaticImageData;
  imageWidth?: number;
  imageHeight?: number;
  gallery?: ProjectGalleryImage[];
  available: boolean;
  status?: string;
};

export type ProjectGalleryImage = {
  src: string | StaticImageData;
  width: number;
  height: number;
  label: string;
  alt: string;
};

export const devProjects: ProjectProps[] = [
  {
    id: 0,
    name: "Investrix",
    description:
      "An investment analytics platform for tracking holdings and transactions, reviewing portfolio health and risk, and exploring AI-assisted suggestions.",
    technologies: ["React", "Flask", "SQLAlchemy", "AI / ML"],
    github: "https://github.com/dhruvkhanna930/investrix",
    demo: "",
    image: "/projects/investrix.png",
    imageWidth: 1536,
    imageHeight: 1024,
    gallery: [
      {
        src: "/projects/investrix/project-2.jpeg",
        width: 1280,
        height: 654,
        label: "Portfolio analytics",
        alt: "Investrix analytics dashboard with portfolio health and diversification metrics",
      },
      {
        src: "/projects/investrix/project-3.jpeg",
        width: 1280,
        height: 949,
        label: "Benchmark comparison",
        alt: "Investrix benchmark comparison and portfolio statistics",
      },
      {
        src: "/projects/investrix/project-4.jpeg",
        width: 1280,
        height: 1069,
        label: "Monte Carlo & rebalancing",
        alt: "Investrix Monte Carlo projection and portfolio rebalancing simulator",
      },
      {
        src: "/projects/investrix/project-5.jpeg",
        width: 1280,
        height: 1071,
        label: "Rebalancing analysis",
        alt: "Investrix hypothetical rebalancing results and portfolio metrics",
      },
      {
        src: "/projects/investrix/project-6.jpeg",
        width: 1280,
        height: 967,
        label: "Risk & correlation",
        alt: "Investrix risk metrics and portfolio correlation matrix",
      },
      {
        src: "/projects/investrix/project-7.jpeg",
        width: 1280,
        height: 927,
        label: "Goals & market mood",
        alt: "Investrix savings goals and market mood dashboard",
      },
      {
        src: "/projects/investrix.png",
        width: 1536,
        height: 1024,
        label: "Architecture",
        alt: "Investrix application architecture",
      },
    ],
    available: true,
  },
  {
    id: 1,
    name: "RAFTA",
    description:
      "A research framework for evaluating semantic, Unicode, and hybrid attacks against retrieval-augmented generation systems and their defenses.",
    technologies: ["Python", "RAG Security", "FAISS", "Transformers"],
    github: "https://github.com/dhruvkhanna930/RAFTA",
    demo: "",
    image: "/projects/rafta.png",
    imageWidth: 2172,
    imageHeight: 724,
    gallery: [
      {
        src: "/projects/rafta/04_ThreatModel.png",
        width: 639,
        height: 581,
        label: "Threat model",
        alt: "RAFTA knowledge database poisoning threat model",
      },
      {
        src: "/projects/rafta/05_HybridAttackPipeline.png",
        width: 1464,
        height: 1142,
        label: "Hybrid attack pipeline",
        alt: "RAFTA two-stage semantic crafter and differential evolution hybrid attack pipeline",
      },
      {
        src: "/projects/rafta/06_PassagCallingAllAttacks.png",
        width: 852,
        height: 703,
        label: "Attack passage evaluation",
        alt: "RAFTA attack pipeline for passing questions and retrieved passages",
      },
      {
        src: "/projects/rafta/08_DefencePipeline.png",
        width: 1120,
        height: 896,
        label: "Defense pipeline",
        alt: "RAFTA retrieval, defense, RAG variant and LLM generation pipeline",
      },
      {
        src: "/projects/rafta/10_ASR_heatmap.png",
        width: 2172,
        height: 724,
        label: "ASR heatmap",
        alt: "RAFTA attack success rate heatmap across defenses and RAG variants",
      },
      {
        src: "/projects/rafta/11_ASR_BarChart.png",
        width: 3868,
        height: 1921,
        label: "ASR bar chart",
        alt: "RAFTA attack success rate bar chart by defense type",
      },
      {
        src: "/projects/rafta/12_CharacterStealth.png",
        width: 4718,
        height: 1840,
        label: "Character stealth analysis",
        alt: "RAFTA character-level perplexity cost and perplexity ratio analysis",
      },
      {
        src: "/projects/rafta/12_systemArch.png",
        width: 924,
        height: 946,
        label: "System architecture",
        alt: "RAFTA system architecture and evaluation layers",
      },
    ],
    available: true,
    status: "Research project",
  },
  {
    id: 2,
    name: "BrainStack",
    description:
      "A collaborative communication platform for creating rooms, joining video channels, sharing files, and managing profiles.",
    technologies: ["Django", "Agora", "FilePond"],
    github: "https://github.com/dhruvkhanna930/BrainStack",
    demo: "",
    image: require(".//../../public/projects/brainstack.png"),
    gallery: [
      {
        src: "/projects/brainstack/01_HomePage.png",
        width: 2880,
        height: 1800,
        label: "Home page",
        alt: "BrainStack home page",
      },
      {
        src: "/projects/brainstack/02_UserProfile.png",
        width: 2880,
        height: 1800,
        label: "User profile",
        alt: "BrainStack user profile page",
      },
      {
        src: "/projects/brainstack/03_RoomPage.png",
        width: 2880,
        height: 1800,
        label: "Room page",
        alt: "BrainStack room page",
      },
      {
        src: "/projects/brainstack/04_VideoRoom.png",
        width: 2880,
        height: 1800,
        label: "Video room",
        alt: "BrainStack video room",
      },
      {
        src: "/projects/brainstack/05_VideoRoomDashboard.png",
        width: 2880,
        height: 1800,
        label: "Video room dashboard",
        alt: "BrainStack video room dashboard",
      },
      {
        src: "/projects/brainstack/06_FIleShareDashboard.png",
        width: 2880,
        height: 1800,
        label: "File sharing",
        alt: "BrainStack file sharing dashboard",
      },
      {
        src: "/projects/brainstack/07_DownloadFilePage.png",
        width: 2880,
        height: 1800,
        label: "Download files",
        alt: "BrainStack downloaded file page",
      },
      {
        src: "/projects/brainstack/08_CreateRoom.png",
        width: 2880,
        height: 1800,
        label: "Create room",
        alt: "BrainStack room creation page",
      },
      {
        src: "/projects/brainstack/09_BrowseTopics.png",
        width: 2880,
        height: 1800,
        label: "Browse topics",
        alt: "BrainStack browse topics page",
      },
      {
        src: "/projects/brainstack/10_EditPprofile.png",
        width: 2880,
        height: 1800,
        label: "Edit profile",
        alt: "BrainStack profile editing page",
      },
    ],
    available: true,
  },
  {
    id: 3,
    name: "Finexos",
    description:
      "A company website for a software startup, built to present its services and give the business a clear online home.",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    github: "",
    demo: "https://www.finexos.in",
    image: require(".//../../public/projects/fin1.png"),
    available: true,
  },
];

export const designProjects = [
  {
    id: 1,
    name: "Hebron Statup Lab Website",
    description:
      "SkyWatch is a convenient and user-friendly tool that allows you to quickly and easily check the current.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Fhsl.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 2,
    name: "RAGS Scrubs Website",
    description:
      "An image generator website that allows users to generate, combine, and download images.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Frags.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 3,
    name: "Crown Branding Agency Website",
    description:
      "A website that reduces the length of your URL using Bit.ly's API",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image:
      "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Fcrown.webp&w=1920&q=75",
    available: false,
  },
  {
    id: 4,
    name: "Titi Mobile App",
    description:
      "TMTM helps you find people who are headed to the same location as you, so you can share a ride and split the cost with them.",
    technologies: ["UX Research", "UI Design", "Prototyping"],
    github: "",
    demo: "",
    image: "/_next/image?url=%2F..%2Fpublic%2Fprojects%2Ftiti.webp&w=1920&q=75",
    available: false,
  },
];
