import type { PortfolioData } from "./types";

export const defaultData: PortfolioData = {
  profile: {
    name: "Mohd Shaibaaz",
    title: "Frontend Developer",
    tagline: "React.js & Next.js engineer building polished, AI-powered web products.",
    about:
      "Frontend Developer specializing in React.js and Next.js, building AI-powered web applications. Internship experience at AceAI Technologies and 5+ deployed projects, including Falcon AI, an AI SaaS content generation dashboard with Groq API integration, Clerk authentication and activity charts, a real-time crypto tracker, and company and restaurant websites. Skilled in TypeScript, Redux Toolkit, REST API integration, and responsive, reusable component architecture.",
    location: "Hyderabad, India",
    phone: "+91 9912083946",
    email: "mohdshaibaaz077@gmail.com",
    linkedin: "https://www.linkedin.com/in/mohd-shaibaaz-6b275027a/",
    github: "https://github.com/dashboard",
    stats: [
      { id: "s1", value: "4+", label: "Deployed projects" },
      { id: "s2", value: "10+", label: "Reusable components" },
      { id: "s3", value: "100+", label: "Cryptos tracked live" },
      { id: "s4", value: "3 mo", label: "Industry internship" },
    ],
  },
  skills: [
    { id: "k1", category: "Languages", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"] },
    { id: "k2", category: "Frameworks", items: ["React.js", "Next.js"] },
    { id: "k3", category: "UI & Components", items: ["Tailwind CSS", "shadcn/ui", "Material UI", "Bootstrap"] },
    { id: "k4", category: "AI Integration", items: ["Groq API (LLM)", "AI content generation", "AI-powered dashboards"] },
    { id: "k5", category: "State Management", items: ["Redux Toolkit", "React Context"] },
    { id: "k6", category: "API & Data", items: ["REST APIs", "Axios", "Fetch API", "Clerk (Auth)"] },
    { id: "k7", category: "Tools & Deployment", items: ["Git", "GitHub", "Vercel", "Netlify"] },
  ],
  experience: [
    {
      id: "e1",
      company: "AceAI Technologies Pvt. Ltd.",
      role: "Frontend Developer Intern",
      period: "July 2025 – September 2025",
      bullets: [
        "Built and optimized AceAI's company website with React.js and Tailwind CSS, delivering a consistent, responsive UI across devices.",
        "Delivered the SeaSide Bake Studio restaurant website with React.js, Redux and Tailwind CSS.",
        "Engineered 10+ reusable React components used across multiple projects, improving scalability and development speed.",
      ],
    },
  ],
  education: [
    {
      id: "d1",
      school: "Osmania University",
      degree: "Bachelor of Commerce (B.Com) in Computer Applications",
      period: "2021 – 2024",
      note: "CGPA: 7.82",
    },
  ],
  certifications: [
    "Certification in React.js, Redux Toolkit & Next.js (Lets Upgrade, LinkedIn Learning)",
    "Advanced Responsive Web Design & JavaScript/TypeScript (Lets Upgrade, LinkedIn Learning)",
    "Soft Skills (TCS)",
  ],
  projects: [
    {
      id: "p1",
      title: "Falcon AI",
      subtitle: "AI SaaS Content Generation Dashboard",
      description:
        "Production-ready dashboard enabling real-time AI content generation and saved query history per user. Integrated Groq API for generation and Clerk for secure authentication, with usage-analytics charts visualizing weekly API consumption trends.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Groq API", "Clerk"],
      liveUrl: "https://ai-dashboard-tawny-eight.vercel.app/",
      githubUrl: "https://github.com/Shaibaaz077/Ai-Dashboard",
      imageUrl: "/projectsImgs/Falcon-Ai.webp",
    },
    {
      id: "p2",
      title: "Crypto Tracker",
      subtitle: "Real-Time Market Dashboard",
      description:
        "Real-time tracking interface monitoring 100+ cryptocurrencies with live REST API price updates, Redux state management and a fully responsive layout.",
      tech: ["React.js", "Redux", "Tailwind CSS", "REST API"],
      liveUrl: "https://ccryptocurrencytracker.netlify.app/",
      githubUrl: "https://github.com/Shaibaaz077/cryptotracker",
      imageUrl: "/projectsImgs/Crypto.webp",
    },
    {
      id: "p3",
      title: "SeaSide Bake Studio",
      subtitle: "Restaurant Website",
      description:
        "Responsive restaurant website delivered during the AceAI internship, built with React.js, Redux and Tailwind CSS.",
      tech: ["React.js", "Redux", "Tailwind CSS"],
      liveUrl: "https://seaside-bake.netlify.app/",
      githubUrl: "https://github.com/Shaibaaz077/seaside-bake",
      imageUrl: "/public/projectsImgs/SeaSide.webp",
    },
    {
      id: "p4",
      title: "AceAI Company Website",
      subtitle: "Corporate Website",
      description:
        "Built and optimized the company website with React.js and Tailwind CSS, delivering a consistent, responsive UI across devices.",
      tech: ["React.js", "Tailwind CSS"],
      liveUrl: "https://brilliant-seahorse-dc1e0f.netlify.app/",
      githubUrl: "https://github.com/Shaibaaz077/ace-ai",
      imageUrl: "/projectsImgs/Ace-ai.webp",
    },
  ],
};
