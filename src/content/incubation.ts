export const stages = [
  "Concept",
  "Research",
  "Prototype",
  "In Development",
] as const;

export const maxIdeaDescription = 4000;

export type IncubationIssue = Partial<
  Record<"name" | "email" | "stage" | "description" | "consent", string>
>;

export function validateIncubation(input: unknown) {
  const source =
    input && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};
  const read = (key: string) =>
    typeof source[key] === "string" ? source[key].trim() : "";
  const data = {
    name: read("name"),
    email: read("email"),
    stage: read("stage"),
    description: read("description"),
    consent: source.consent === true,
  };
  const errors: IncubationIssue = {};
  if (!data.name) errors.name = "Enter your full name.";
  if (data.name.length > 120 || /[\r\n]/.test(data.name))
    errors.name = "Use a single line of up to 120 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";
  if (data.email.length > 254 || /[\r\n]/.test(data.email))
    errors.email = "Use a single line of up to 254 characters.";
  if (data.stage && !stages.includes(data.stage as (typeof stages)[number]))
    errors.stage = "Choose a valid idea stage.";
  if (!data.description || data.description.length > maxIdeaDescription)
    errors.description =
      "Describe your idea briefly in up to 4,000 characters.";
  if (!data.consent)
    errors.consent = "Please give permission to contact you about this idea.";
  return { errors, data };
}
