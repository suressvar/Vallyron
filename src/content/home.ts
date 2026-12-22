import softwarePhoto from "@/assets/navigation/company-color.webp";
import aiPhoto from "@/assets/navigation/solutions-color.webp";
import hardwarePhoto from "@/assets/navigation/products-color.webp";
import embeddedPhoto from "@/assets/navigation/services-color.webp";
import { rangaFarmsCaseStudy, services } from "./navigation";
export const capabilities = [
  [
    "Software Engineering",
    "Websites, apps, billing, stock and management systems.",
    "Explore Software Engineering",
    services[0][1],
    softwarePhoto,
  ],
  [
    "Artificial Intelligence",
    "Chatbots and AI features that answer questions and reduce routine work.",
    "Explore AI",
    services[1][1],
    aiPhoto,
  ],
  [
    "Hardware Engineering",
    "Electronic design, PCB prototyping and RFID, biometric and queue systems.",
    "Explore Hardware Engineering",
    services[2][1],
    hardwarePhoto,
  ],
  [
    "Embedded Systems",
    "Firmware, microcontroller systems and connected device integration.",
    "Explore Embedded Systems",
    services[3][1],
    embeddedPhoto,
  ],
] as const;
export const journey = [
  [
    "Where it began",
    "A conversation with Ranga Farms about stock and billing became a project to build a system around the way the business worked.",
    "Read the Case Study",
    rangaFarmsCaseStudy,
  ],
  [
    "What came next",
    "We expanded from stock and billing into enterprise resource planning, HR applications, API automation and e-commerce projects.",
  ],
  [
    "Where we are today",
    "Our focus spans software engineering, artificial intelligence, hardware engineering and embedded systems. We begin with the problem and choose the technology that fits.",
  ],
] as const;
export const steps = [
  {
    title: "Discover",
    description: "We learn how you work today and define the problem.",
    focus: "Discovery focus",
    topics: ["Current workflow", "Problem to solve"],
  },
  {
    title: "Scope",
    description: "We agree on features, limits, cost and timeline in writing.",
    focus: "Written scope",
    topics: ["Features and limits", "Cost and timeline"],
  },
  {
    title: "Design",
    description: "You see the screens and technical plan before development.",
    focus: "Design review",
    topics: ["Screen designs", "Technical plan"],
  },
  {
    title: "Build and Test",
    description: "You review progress, and we test against your requirements.",
    focus: "Build review",
    topics: ["Progress discussion", "Checks against requirements"],
  },
  {
    title: "Deliver",
    description:
      "We set it up, show your team how to use it and agree on support.",
    focus: "Handover",
    topics: ["Setup and walkthrough", "Support arrangements"],
  },
] as const;
export const faqs = [
  [
    "What do you build?",
    "Websites, applications, business systems, AI features, hardware and embedded systems.",
  ],
  [
    "I only have an idea. Can we talk?",
    "Yes. Tell us the problem, and we will help you shape the first version.",
  ],
  [
    "Can you work with our existing system?",
    "Often, yes. We first check how it is built and what access is available.",
  ],
  [
    "Do we need technical knowledge?",
    "No. Explain your work in your own words.",
  ],
  [
    "Can you add AI to our business?",
    "Where it helps. We first check the task, the available information and how results will be verified.",
  ],
  [
    "How much will it cost?",
    "It depends on the features and hardware. You receive an estimate after scoping.",
  ],
  [
    "How long will it take?",
    "You receive a timeline with milestones once the scope is agreed.",
  ],
  ["How do we start?", "Send an enquiry."],
];
