import type { Metadata } from "next";
import { ourProductsActive } from "./visibility";
export const name = "Vallyron Technologies";
const origin = new URL(process.env.SITE_URL || "http://localhost:3000");
export const indexable =
  process.env.ALLOW_INDEXING === "true" && origin.protocol === "https:";
export const absolute = (path: string) => new URL(path, origin).href;

export const pages = {
  "/": [
    "Vallyron Technologies",
    "Software, AI and connected devices built for real work. Based in Coimbatore, India.",
  ],
  "/services/software-engineering": [
    "Software Engineering",
    "Software built around the way people work: websites, apps, business systems and digital presence.",
  ],
  "/services/artificial-intelligence": [
    "Artificial Intelligence",
    "AI that helps people find answers and complete tasks with clear verification.",
  ],
  "/services/hardware-engineering": [
    "Hardware Engineering",
    "RFID, biometric and queue management systems for access, attendance, tracking and waiting lines.",
  ],
  "/services/embedded-systems": [
    "Embedded Systems",
    "Embedded software and circuits that sense, respond, communicate or control a process.",
  ],
  ...(ourProductsActive
    ? {
        "/products/our-products": [
          "Our Products",
          "Product information and product exploration at Vallyron Technologies.",
        ] as const,
      }
    : {}),
  "/products/client-projects": [
    "Client Projects",
    "Systems shaped around the people who use them.",
  ],
  "/products/incubation": [
    "Incubation",
    "Product incubation at Vallyron Technologies.",
  ],
  "/company/about-us": [
    "About Us",
    "The story, mission and values behind Vallyron Technologies in Coimbatore, India.",
  ],
  "/company/leadership": [
    "Leadership",
    "The founders and leadership team at Vallyron Technologies.",
  ],
  "/company/careers": [
    "Careers",
    "Careers and opportunities at Vallyron Technologies in Coimbatore, India.",
  ],
  "/company/stories": [
    "Stories",
    "Stories from Vallyron Technologies and how our work began.",
  ],
  "/solutions/enterprise-solutions": [
    "Enterprise Solutions",
    "Enterprise solutions from Vallyron Technologies.",
  ],
  "/solutions/business-automation": [
    "Business Automation",
    "Business automation solutions from Vallyron Technologies.",
  ],
  "/solutions/intelligent-systems": [
    "Intelligent Systems",
    "Intelligent systems solutions from Vallyron Technologies.",
  ],
  "/solutions/embedded-vision": [
    "Embedded Vision",
    "Embedded vision solutions from Vallyron Technologies.",
  ],

  "/company/contact": [
    "Contact Us",
    "Share a project idea, business challenge or detailed brief with Vallyron Technologies.",
  ],
  "/company/resources": [
    "Resources",
    "Find Vallyron brand information, terms, privacy information and project support.",
  ],
} as const;
export function pageMeta(path: keyof typeof pages): Metadata {
  const [label, description] = pages[path] ?? [
    "Our Products",
    "Product information and product exploration at Vallyron Technologies.",
  ];
  const title = path === "/" ? name : label + " | " + name;
  return {
    title,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: {
      title,
      description,
      type: "website",
      url: absolute(path),
      siteName: name,
    },
  };
}
