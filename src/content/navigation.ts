import { ourProductsActive } from "@/config/visibility";
export const contact = "/company/contact";
export const about = "/company/about-us";
export const resources = "/company/resources";
export const clientProjects = "/products/client-projects";
export const rangaFarmsCaseStudy = clientProjects + "#ranga-farms";
export const services = [
  ["Software Engineering", "/services/software-engineering"],
  ["Artificial Intelligence", "/services/artificial-intelligence"],
  ["Hardware Engineering", "/services/hardware-engineering"],
  ["Embedded Systems", "/services/embedded-systems"],
] as const;
export const products = [
  ...(ourProductsActive
    ? ([["Our Products", "/products/our-products"]] as const)
    : []),
  ["Client Projects", clientProjects],
  ["Incubation", "/products/incubation"],
] as const;
export const company = [
  ["About Us", about],
  ["Leadership", "/company/leadership"],
  ["Careers", "/company/careers"],
  ["Stories", "/company/stories"],
] as const;
export const solutions = [
  ["Enterprise Solutions", "/solutions/enterprise-solutions"],
  ["Business Automation", "/solutions/business-automation"],
  ["Intelligent Systems", "/solutions/intelligent-systems"],
  ["Embedded Vision", "/solutions/embedded-vision"],
] as const;
export const resourceLinks = [
  ["Brand Guidelines", resources + "#brand"],
  ["Terms and Conditions", resources + "#terms"],
  ["Privacy Policy", resources + "#privacy"],
  ["Support", resources + "#support"],
] as const;
type Group = {
  label: string;
  href?: string;
  items?: readonly (readonly [string, string])[];
};
export const menu: Group[] = [
  { label: "Products", items: products },
  { label: "Services", items: services },
  { label: "Solutions", items: solutions },
  { label: "Company", items: company },
];
export const footer: Group[] = [
  {
    label: "Discover",
    items: [
      ["Home", "/"],
      ["Who We Are", "/#who-we-are"],
      ["What We Build", "/#what-we-build"],
      ["Our Journey", "/#our-journey"],
      ["How We Work", "/#how-we-work"],
      ["FAQ", "/#faq"],
    ],
  },
  { label: "Products", items: products },
  { label: "Services", items: services },
  { label: "Solutions", items: solutions },
  {
    label: "Company",
    items: [
      ["About Us", about],
      ["Leadership", "/company/leadership"],
      ["Careers", "/company/careers"],
      ["Stories", "/company/stories"],
      ["Contact Us", contact],
    ],
  },
  { label: "Resources", items: resourceLinks },
];
