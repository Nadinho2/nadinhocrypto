import { Project, Experience, Education, Skill, PersonalInfo } from "@/types";

export const personalInfo: PersonalInfo = {
  name: "Nadinho",
  role: "Full Stack Web3 Developer & Instructor",
  location: "Nigeria, Remote",
  profileImage: "https://unavatar.io/twitter/nadinhocrypto", // Using a stable profile image source from X
  socials: [
    {
      platform: "X",
      url: "https://x.com/nadinhocrypto",
      icon: "Twitter",
    },
    {
      platform: "GitHub",
      url: "https://github.com/nadinho2",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/amuchiennamdi/",
      icon: "Linkedin",
    },
  ],
};

export const projects: Project[] = [
  {
    title: "First Sons Web3 Academy",
    description:
      "A straight-line Web3 academy for complete beginners, built around Vibe Coding—shipping real projects with AI tools and Discord-first community support.",
    techStack: ["Web3", "AI Tools", "Discord", "Cohort-Based"],
    liveLink: "https://www.firstsons.xyz/",
  },
  {
    title: "SCALAR Market",
    description: "A minimalist prediction market built on the Arc Testnet. Users can bet on outcomes of future events with a clean, intuitive interface.",
    techStack: ["Next.js", "TypeScript", "Arc Protocol", "Solidity", "Tailwind CSS"],
    liveLink: "https://scarlarmarket.vercel.app/",
  },
  {
    title: "UltimaSpark Academy",
    description: "Modern online education platform dedicated to Web3 development. Providing high-quality courses and resources for aspiring blockchain developers.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveLink: "https://www.ultimaspark.com",
  },
  {
    title: "Chibz AI Automation",
    description:
      "Portfolio and services site for AI automation workflows, AI agents, and chatbots—highlighting hands-on cohorts teaching n8n, Make, Zapier, and agent building.",
    techStack: ["AI Automation", "n8n", "Make", "Zapier", "AI Agents"],
    liveLink: "https://chibz.vercel.app/",
  },
  {
    title: "Octra",
    description:
      "Launch and ecosystem landing page for a Fully Homomorphic Encryption (FHE) Layer-1—enabling private smart contracts and encrypted AI computation.",
    techStack: ["Blockchain", "FHE", "Privacy", "AI Compute"],
    liveLink: "https://octra-three.vercel.app/",
  },
  {
    title: "Stake on Arc",
    description: "A full-featured staking dApp with a native token on the Arc blockchain. Features yield generation and secure asset management.",
    techStack: ["React", "Ethers.js", "Solidity", "Arc Network", "Tailwind CSS"],
    liveLink: "https://stakeonarc.vercel.app/",
  },
  {
    title: "BTC Yield Vault",
    description: "Gasless Bitcoin DCA (Dollar Cost Averaging) + Auto-Lend application built on Starknet. Optimizing yields for BTC holders with minimal friction.",
    techStack: ["Starknet", "Cairo", "Next.js", "TypeScript", "Argent-X"],
    liveLink: "https://btc-yield-vault.vercel.app",
  },
  {
    title: "CryptoVault",
    description:
      "Crypto portfolio companion with live CoinGecko prices, trending coins, wallet portfolio view via injected wallets, and beginner-friendly buying guides tailored for Nigerians.",
    techStack: ["CoinGecko API", "Injected Wallets", "Guides", "Market Data"],
    liveLink: "https://crypto-portfolio-website.vercel.app/",
  },
  {
    title: "VibeRisk",
    description: "Risk management and trading journal tool for professional traders. Track your performance and manage risk with advanced metrics.",
    techStack: ["Next.js", "TypeScript", "Chart.js", "PostgreSQL"],
    liveLink: "https://viberisk-17i6.vercel.app/",
  },
  {
    title: "OddsEdge",
    description: "Advanced odds calculator featuring EV (Expected Value) and parlay calculations to help bettors make data-driven decisions.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    liveLink: "https://oddsedge-zeta.vercel.app/#",
  },
  {
    title: "Vendora",
    description:
      "Minimalist e-commerce aggregator for curated imports and affiliate deals—focused on clean product discovery, filtering, and fast checkout.",
    techStack: ["E-commerce", "Affiliate Deals", "Search & Filters", "Catalog"],
    liveLink: "https://vendora-gamma.vercel.app/",
  },
  {
    title: "Boomkas",
    description:
      "A 2026 playbook for agentic AI tools—discover, compare, and filter a curated list of tools with pricing and capabilities.",
    techStack: ["Agentic AI", "Search", "Filters", "Comparisons"],
    liveLink: "https://boomkas.vercel.app/",
  },
  {
    title: "MikeNazy Merchandize",
    description:
      "E-commerce storefront for Nigerian fashion with wholesale and retail pricing, new arrivals, and WhatsApp checkout for fast ordering.",
    techStack: ["Lovable", "E-commerce", "WhatsApp Checkout"],
    liveLink: "https://mikenazymerchandize.lovable.app/",
  },
  {
    title: "NaijaSubHub",
    description:
      "VTU platform for instant data, airtime, and TV subscriptions—built for 24/7 availability, fast delivery, and competitive pricing.",
    techStack: ["Lovable", "VTU", "Subscriptions", "Payments"],
    liveLink: "https://naijasubhub.lovable.app",
  },
  {
    title: "Trading Bot",
    description:
      "Rule-based trading bot that automates entries, exits, and risk controls—designed for disciplined execution and repeatable strategies.",
    techStack: ["Python", "Exchange APIs", "Risk Management"],
  },
];

export const skills: Skill[] = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
  },
  {
    category: "Backend & Web3",
    items: ["Node.js", "Python", "Solidity", "Cairo", "Ethers.js", "Starknet.js", "Hardhat", "Foundry"],
  },
  {
    category: "Protocols & Tools",
    items: ["Arc Network", "Starknet", "Ethereum", "PostgreSQL", "Git", "Docker", "Lovable", "TraeAI", "Claude Code"],
  },
  {
    category: "Soft Skills",
    items: ["Teaching", "Curriculum Design", "Technical Writing", "Mentorship"],
  },
];

export const experiences: Experience[] = [
  {
    role: "Founder & Lead Instructor",
    company: "UltimaSpark Academy",
    period: "2021 - Present",
    description: [
      "Building a modern online education platform for Web3 development.",
      "Developing comprehensive curriculums for Full Stack Web3 development.",
      "Mentoring students and helping them transition into the blockchain space.",
    ],
  },
  {
    role: "Founder",
    company: "First Sons Academy",
    period: "2020 - Present",
    description: [
      "Established an educational foundation for technical skill acquisition.",
      "Leading technical workshops and seminars on software engineering and blockchain.",
    ],
  },
  {
    role: "Full Stack Web3 Developer",
    company: "Freelance / Projects",
    period: "2018 - Present",
    description: [
      "Building production-ready dApps on various chains like Ethereum, Arc, and Starknet.",
      "Designing clean, minimalist user interfaces for complex Web3 applications.",
      "Specializing in gas-optimized smart contracts and efficient frontend integrations.",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Science in Information Technology",
    institution: "Modibbo Adama University of Technology Yola",
    period: "2014 - 2018",
    location: "Adamawa State, Nigeria",
  },
];
