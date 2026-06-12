import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export const SOCIAL_LINKS = [
    {
        name: "GitHub",
        icon: Github,
        url: "https://github.com/Carletoz?tab=repositories",
    },
    {
        name: "LinkedIn",
        icon: Linkedin,
        url: "https://linkedin.com/", // Placeholder
    },
    {
        name: "Twitter",
        icon: Twitter,
        url: "https://twitter.com/", // Placeholder
    },
    {
        name: "Email",
        icon: Mail,
        url: "mailto:contact@example.com", // Placeholder
    },
];

export const TECH_STACK = [
    { name: "JavaScript", category: "Language" },
    { name: "TypeScript", category: "Language" },
    { name: "Python", category: "Language" },
    { name: "Solidity", category: "Blockchain" },
    { name: "React", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "PostgreSQL", category: "Database" },
    { name: "MongoDB", category: "Database" },
    { name: "Hardhat", category: "Blockchain" },
];

export const PROJECTS = [
    {
        id: 1,
        title: "DeFi Exchange Platform",
        description: "A decentralized exchange built on Ethereum allowing users to swap tokens with low fees.",
        tech: ["Solidity", "React", "Web3.js"],
        image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1000",
        links: {
            demo: "#",
            github: "#",
        },
    },
    {
        id: 2,
        title: "NFT Marketplace",
        description: "A digital marketplace for crypto collectibles and non-fungible tokens.",
        tech: ["Next.js", "Tailwind HTML", "IPFS"],
        image: "/nft-project.png",
        links: {
            demo: "#",
            github: "#",
        },
    },
    {
        id: 3,
        title: "Task Management App",
        description: "A collaborative task management tool with real-time updates.",
        tech: ["React", "Firebase", "Redux"],
        image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=1000",
        links: {
            demo: "#",
            github: "#",
        },
    },
];

export const EXPERIENCE = [
    {
        id: 1,
        role: "Senior Fullstack Developer",
        company: "Tech Innovators Inc.",
        period: "2021 - Present",
        description: "Leading a team of developers in building scalable web applications using React and Node.js.",
    },
    {
        id: 2,
        role: "Blockchain Developer",
        company: "Crypto Solutions",
        period: "2019 - 2021",
        description: "Developed smart contracts and dApps on the Ethereum blockchain.",
    },
];
