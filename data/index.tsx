import { Download, File, Linkedin, Mail, User, Zap } from "lucide-react";

import type { StaticImageData } from "next/image";
import {
  appDevIcon,
  aqua,
  asanaIcon,
  athonLogo,
  awsLogo,
  backendIcon,
  ben,
  chevronLogo,
  client_1,
  client_2,
  client_3,
  client_4,
  cloudHostingIcon,
  cyberspace,
  discord,
  dribble,
  dribbleIcon,
  facebook,
  figmaIcon,
  framerIcon,
  fivestars,
  ceegas,
  frontendIcon,
  gitLogo,
  graphicDesignIcon,
  instagramIcon,
  lagis,
  lagosnawaLogo,
  linkedInIcon,
  mongoLogo,
  nestLogo,
  nodeLogo,
  notionIcon,
  ozoza,
  payverseLogo,
  pinterest,
  pipi,
  pixelworksLogo,
  project_1,
  project_2,
  project_3,
  project_4,
  reactLogo,
  reactNativeLogo,
  seoOptIcon,
  slackIcon,
  snapchat,
  sour,
  spotify,
  tailwindLogo,
  volt,
  vortexLogo,
  webcr,
  webDesignIcon,
  webDevIcon,
  webflowIcon,
  XLogo,
} from "@/app/assets/assets";
import { Github, Instagram } from "lucide-react";

import {
  counterListsType,
  FAQ,
  FollowerData,
  myExperienceTypes,
  myServicesPlansTypes,
  myServicesTypes,
  myShowCasesTypes,
  myStackTypes,
  socialBrandsTypes,
  testimonialsTypes,
} from "@/types";
import { socialListsTypes } from "@/types";
import { pagesListsType } from "@/types";

export const pagesLists: pagesListsType[] = [
  {
    id: 1,
    title: "Home",
    href: "/",
    icon: <User />,
  },
  {
    id: 2,
    title: "Services",
    href: "/services",
    icon: <Zap />,
  },
  {
    id: 3,
    title: "Contact",
    href: "/contact",
    icon: <Mail />,
  },
];

export const socialLists: socialListsTypes[] = [
  {
    id: 1,
    title: "Linkedin",
    icon: <Linkedin size={22} />,
    link: "https://www.linkedin.com/in/bryan-ojji-868271105/",
  },
  {
    id: 2,
    title: "Resume",
    icon: <File size={22} />,
    link: "/resume.pdf",
  },
];

export const socialBrands: socialBrandsTypes[] = [
  {
    id: 1,
    name: "Discord",
    icon: discord,
    link: "https://discord.com",
  },
  {
    id: 2,
    name: "Dribbble",
    icon: dribble,
    link: "https://dribbble.com",
  },
  {
    id: 3,
    name: "Facebook",
    icon: facebook,
    link: "https://facebook.com",
  },
  {
    id: 4,
    name: "Pinterest",
    icon: pinterest,
    link: "https://pinterest.com",
  },
  {
    id: 5,
    name: "SnapChat",
    icon: snapchat,
    link: "https://snapchat.com",
  },
  {
    id: 6,
    name: "Spotify",
    icon: spotify,
    link: "https://open.spotify.com",
  },
];

export const counterLists: counterListsType[] = [
  {
    id: 1,
    title: "Satisfied Clients",
    value: 40,
  },
  {
    id: 2,
    title: "Years of Experience",
    value: 5,
  },
  {
    id: 3,
    title: "Completed Tasks",
    value: 70,
  },
];

export const myExperience: myExperienceTypes[] = [
  {
    id: 1,
    year: "2025",
    title: "Frontend Developer",
    company: "CyberSpace Limited",
    label: "Fintech Firm",
    description:
      "Engineered and refined critical user-facing components—including payment gateways and dashboards—to drive secure transactions and scalable digital growth.",
    link: "cyberspace.net.ng",
    logo: cyberspace,
  },
  {
    id: 2,
    year: "2023 - 2025",
    title: "Full Stack Developer (Remote)",
    company: "LagosNawa",
    label: "Digital and Media Agency",
    description:
      "Led end-to-end development of digital platforms, integrating custom features for news publishing, user interaction, and property listings to expand Lagosnawa’s multi-sector ecosystem.",
    link: "lagosnawa.com",
    logo: lagosnawaLogo,
  },
  {
    id: 3,
    year: "2023 - 2024",
    title: "Solutions Enigneer",
    company: "Chevron",
    label: "Energy - Oil and Gas",
    description:
      "Developed automation scripts and optimized internal digital tools to streamline workflows, reducing manual effort and improving overall operational efficiency.",
    link: "chevron.com",
    logo: chevronLogo,
  },
  {
    id: 4,
    year: "2022 - 2023",
    title: "Lead Frontend Developer",
    company: "Payv3rse",
    label: "CryptoCurrency",
    description:
      "Developed and optimized responsive web interfaces for Pay3rse’s fintech platform, ensuring intuitive user experiences and smooth digital transactions.",
    link: "payv3rse.com",
    logo: payverseLogo,
  },
];

export const myStack: myStackTypes[] = [
  {
    id: 1,
    title: "React JS",
    description: "JavaScript Library for Building User Interfaces",
    logo: reactLogo,
    link: "https://reactjs.org",
  },
  {
    id: 2,
    title: "React Native",
    description: "Framework for Building Native Apps",
    logo: reactNativeLogo,
    link: "https://reactnative.dev",
  },
  {
    id: 3,
    title: "NodeJS",
    description: "JavaScript Runtime Environment",
    logo: nodeLogo,
    link: "https://nodejs.org",
  },
  {
    id: 4,
    title: "Mongo DB",
    description: "NoSQL Database",
    logo: mongoLogo,
    link: "https://www.mongodb.com",
  },
  {
    id: 5,
    title: "Git",
    description: "Version Control System",
    logo: gitLogo,
    link: "https://git-scm.com",
  },
  {
    id: 6,
    title: "Tailwind CSS",
    description: "Utility-First CSS Framework",
    logo: tailwindLogo,
    link: "https://tailwindcss.com",
  },
  {
    id: 7,
    title: "NestJS",
    description: "Progressive Node.js Framework",
    logo: nestLogo,
    link: "https://nestjs.com",
  },
  {
    id: 8,
    title: "Amazon Web Services",
    description: "Comprehensive Cloud Computing Services",
    logo: awsLogo,
    link: "https://aws.amazon.com",
  },
];

export const myServices: myServicesTypes[] = [
  {
    id: 1,
    title: "Frontend Development",
    description:
      "Building sleek, responsive, and user-friendly interfaces with modern frameworks and design principles.",
    icon: frontendIcon,
    link: "/services",
  },
  {
    id: 2,
    title: "Backend Development",
    description:
      "Developing secure, efficient, and scalable server-side applications tailored to your business needs.",
    icon: backendIcon,
    link: "/services",
  },
  {
    id: 3,
    title: "App Development",
    description:
      "Creating cross-platform mobile applications with smooth performance and engaging user experiences.",
    icon: appDevIcon,
    link: "/services",
  },
  {
    id: 4,
    title: "Cloud & Hosting Solutions",
    description:
      "Providing reliable cloud deployment, hosting, and server management for seamless online presence.",
    icon: cloudHostingIcon,
    link: "/services",
  },
];

export const myShowCases: myShowCasesTypes[] = [
  {
    id: 1,
    title: "Ceegas",
    description:
      "Your one-stop shop for premium gas and gas-related products. Quality and safety for your home and business.",
    link: "ceegas.store",
    type: "Gas Supply & Equipment Store",
    theme: "Light",
    pages: 5,
    image: ceegas,
  },
  {
    id: 2,
    title: "5Stars Football League",
    description:
      "The ultimate football league experience! Join the competition, watch live matches, and support your favorite teams.",
    link: "5starsteams.com",
    type: "Football League",
    theme: "Dark",
    pages: 5,
    image: fivestars,
  },
  {
    id: 1,
    title: "Payv3rse",
    description:
      "Redefining digital finance with secure, fast, and borderless payment solutions for individuals and businesses.",
    link: "payv3rse.co",
    type: "CryptoCurrency Exchange",
    theme: "Dark",
    pages: 4,
    image: project_1,
  },
  {
    id: 2,
    title: "JumpQ App",
    description:
      "Streamlining queues with a phygital platform that simplifies verification, document submission, and service access.",
    link: "jumpqapp.com",
    type: "IT Services",
    theme: "Light",
    pages: 5,
    image: project_2,
  },
  {
    id: 3,
    title: "Believers Equipping Network",
    description:
      "A church platform built to share sermons, events, and resources while connecting members online.",
    link: "https://www.believersequippingnetwork.org/",
    type: "Church / Ministry",
    theme: "Dark",
    pages: 6,
    image: ben,
  },

  {
    id: 4,
    title: "Pipichat Mobile App",
    description:
      "A next-gen social media app with messaging, notifications, rewards, and real-time engagement features.",
    link: "pipiafrica.com",
    type: "Social Media",
    theme: "Light",
    pages: 6,
    image: pipi,
  },
  {
    id: 5,
    title: "Lagosnawa Mobile App",
    description:
      "A modern news platform delivering real-time stories, updates, and push notifications to readers in Lagos.",
    link: "lagosnawa.com",
    type: "News",
    theme: "Light",
    pages: 6,
    image: lagis,
  },
  {
    id: 6,
    title: "Voltatec",
    description:
      "Showcasing innovative solar energy solutions with a clean, professional digital presence.",
    link: "voltatec.com",
    type: "Solar Energy",
    theme: "Light",
    pages: 6,
    image: volt,
  },
  {
    id: 7,
    title: "Source Solar",
    description:
      "Building trust and visibility for a solar company with an informative, client-focused web platform.",
    link: "source-solar.de",
    type: "Solar",
    theme: "Light",
    pages: 6,
    image: sour,
  },
  {
    id: 8,
    title: "AquaEarth",
    description:
      "A professional consulting website highlighting services, achievements, and a call-to-action for clients.",
    link: "new.aquaearthconsulting.com",
    type: "Business",
    theme: "Light",
    pages: 6,
    image: aqua,
  },
  {
    id: 9,
    title: "Ozoza Initiative",
    description:
      "A charity platform designed to showcase projects, drive donations, and amplify community impact.",
    link: "ozozainitiative.org",
    type: "Charity",
    theme: "Light",
    pages: 6,
    image: ozoza,
  },
  {
    id: 10,
    title: "Webcrafts By Chris",
    description:
      "A creative agency website presenting web design, development, and digital solutions for businesses.",
    link: "webcraftsbychris.com",
    type: "Agency",
    theme: "Light",
    pages: 6,
    image: webcr,
  },
];

export const testimonials: testimonialsTypes[] = [
  {
    id: 1,
    name: "Micheal Grant (CEO, Voltatec)",
    description:
      "Bryan turned our idea into a solid, user-friendly website. He’s dependable, pays attention to the details, and gets things done on time.",
    location: "Berlin, Germany.",
    avatar: client_2,
  },

  {
    id: 2,
    name: "Richard Alegbe (CEO, Pipiafrica)",
    description:
      "Working with Bryan was a game-changer for my online business. His web design skills are exceptional.",
    location: "Cape Town, South Africa.",
    avatar: client_3,
  },
  {
    id: 3,
    name: "Blessing Jimmy",
    description:
      "Bryan is professional and dedicated, always ensuring his work makes a positive impact.",
    location: "Lagos, Nigeria.",
    avatar: client_1,
  },
  {
    id: 4,
    name: "Ayomide Popoola",
    description:
      "Working with Bryan is easy and productive—he brings technical skills and creative ideas to every project.",
    location: "Lagos, Nigeria.",
    avatar: client_4,
  },
];

export const myServicesPlans: myServicesPlansTypes[] = [
  {
    id: 1,
    service: "Frontend Development",
    price: "$50",
    description:
      "Building responsive, user-friendly interfaces with modern frameworks and clean design.",
    completedWorks: "25+",
    experience: "6+ years",
    totalHoursWorked: "500+ hours",
    icon: webDesignIcon,
  },
  {
    id: 2,
    service: "Backend Development",
    price: "$60",
    description:
      "Developing secure, scalable, and high-performing server-side solutions to power applications.",
    completedWorks: "20+",
    experience: "3+ years",
    totalHoursWorked: "400+ hours",
    icon: webDevIcon,
  },
  {
    id: 3,
    service: "App Development",
    price: "$70",
    description:
      "Creating cross-platform mobile apps with seamless performance and engaging user experiences.",
    completedWorks: "15+",
    experience: "2+ years",
    totalHoursWorked: "300+ hours",
    icon: appDevIcon,
  },
];

export const faqData: FAQ[] = [
  {
    question: "Can you work with clients remotely?",
    answer:
      "Absolutely! I have experience working with clients from all around the world. Through effective communication channels such as email, video calls, and project management tools, I ensure seamless collaboration regardless of geographical location.",
  },
  {
    question: "Will my website be mobile-friendly?",
    answer:
      "Absolutely! Mobile responsiveness is a top priority in today's digital landscape. I design and develop websites that are fully responsive and adaptable to various devices and screen sizes. Your website will provide an optimal user experience whether accessed via desktops, smartphones, or tablets.",
  },
  {
    question: "How long does it typically take to complete a project?",
    answer:
      "The timeline for each project varies depending on its scope and complexity. Factors such as the number of pages, functionalities, and the client feedback process can impact the timeline. Upon discussing your project requirements, I will provide you with a realistic timeline and keep you updated throughout the process.",
  },
  {
    question: "Can you integrate third-party tools into my website?",
    answer:
      "Yes, I have experience integrating various third-party tools, plugins, and platforms into websites. Whether you need to integrate e-commerce functionalities, social media integration, email marketing services, or anything else, I can recommend and help ensure smooth integration.",
  },
  {
    question: "Do you offer website maintenance?",
    answer:
      "Yes, I offer website maintenance services to ensure your website remains up to date, secure, and optimized. From performance updates to adding new features and content, I can provide ongoing support to keep your website running smoothly.",
  },
  {
    question: "How do you handle website revisions?",
    answer:
      "I value your input and collaboration throughout the design process. Upon completing an initial design, I encourage you to provide feedback. I incorporate your suggestions and revisions to ensure the final product aligns with your vision.",
  },
  {
    question: "Can you optimize my website?",
    answer:
      "Certainly! I incorporate search engine optimization (SEO) best practices into my development process. This includes using relevant keywords, optimizing meta tags, creating search-engine-friendly URLs, and ensuring your website has a solid foundation for better search engine visibility.",
  },
  {
    question: "What are your payment terms?",
    answer:
      "Payment terms may vary depending on the project scope and duration. Generally, I request an initial deposit before commencing work.",
  },
];

export const followerData: FollowerData[] = [
  {
    platform: "twitter",
    followers: "12.6K",
    url: "https://twitter.com/",
    icon: XLogo,
  },
  {
    platform: "Instagram",
    followers: "8.3K",
    url: "https://www.instagram.com/",
    icon: instagramIcon,
  },
  {
    platform: "LinkedIn",
    followers: "2.5K",
    url: "https://www.linkedin.com/",
    icon: linkedInIcon,
  },
  {
    platform: "Dribbble",
    followers: "3.2K",
    url: "https://dribbble.com/",
    icon: dribbleIcon,
  },
];
