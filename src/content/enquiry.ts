import { productDemosActive } from "@/config/visibility";
export const topics = {
  software: ["Software", "Software"],
  ai: ["Artificial Intelligence", "Artificial Intelligence"],
  hardware: ["Hardware", "Hardware and Embedded Systems"],
  embedded: ["Embedded Systems", "Hardware and Embedded Systems"],
  railway: ["Railway Chatbot demo", "Artificial Intelligence"],
  estate: ["Estate Management ERP demo", "Software"],
  product: ["Product idea", "Something Else"],
  support: ["Support", "Something Else"],
} as const;
export function isTopic(key: string): key is keyof typeof topics {
  return (
    Object.hasOwn(topics, key) &&
    (productDemosActive || (key !== "railway" && key !== "estate"))
  );
}
export const types = [
  "Software",
  "Artificial Intelligence",
  "Hardware and Embedded Systems",
  "Digital Presence",

  "Something Else",
];
export const fields = {
  name: { label: "Your full name", max: 120, auto: "name", type: "text" },
  email: {
    label: "Your email address",
    max: 254,
    auto: "email",
    type: "email",
  },
  phone: {
    label: "Your contact number (optional)",
    max: 30,
    auto: "tel",
    type: "tel",
  },
  company: {
    label: "Your company name (optional)",
    max: 160,
    auto: "organization",
    type: "text",
  },
  timeline: {
    label: "Project timeline, if available (optional)",
    max: 160,
    auto: "off",
    type: "text",
  },
};
export type Issue = Partial<
  Record<
    keyof typeof fields | "requirement" | "description" | "consent",
    string
  >
>;
export const maxDescription = 4000;
export function validate(input: unknown) {
  const source =
    input && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};
  const read = (key: string) =>
    typeof source[key] === "string" ? source[key].trim() : "";
  const topic = read("topic");
  const data = {
    name: read("name"),
    email: read("email"),
    phone: read("phone"),
    company: read("company"),
    timeline: read("timeline"),
    description: read("description"),
    requirement: read("requirement"),
    consent: source.consent === true,
    topic: isTopic(topic) ? topics[topic][0] : "",
  };
  const errors: Issue = {};
  if (!data.name) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";
  if (
    data.phone &&
    (!/^\+?[\d ().-]+$/.test(data.phone) ||
      !/^\d{7,15}$/.test(data.phone.replace(/\D/g, "")))
  )
    errors.phone = "Enter a number with 7 to 15 digits.";
  for (const key of Object.keys(fields) as (keyof typeof fields)[]) {
    if (data[key].length > fields[key].max || /[\r\n]/.test(data[key]))
      errors[key] =
        "Use a single line of up to " + fields[key].max + " characters.";
  }
  if (!types.includes(data.requirement))
    errors.requirement = "Choose a requirement type.";
  if (!data.description || data.description.length > maxDescription)
    errors.description = "Describe your request in up to 4,000 characters.";
  if (!data.consent)
    errors.consent = "Please give consent to send this enquiry.";
  return { errors, data };
}
