import { Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, rangaFarmsCaseStudy } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/products/client-projects");
export default function ClientProjects() {
  return (
    <>
      <Intro
        label="Client Projects"
        title="Systems shaped around the people who use them."
      >
        <p>
          Software, automation and operational systems designed and built around
          real client workflows across trading, agriculture, teams and online
          retail.
        </p>
      </Intro>
      <Section label="Portfolio Introduction">
        <p>
          Each engagement begins by understanding how a team already handles its
          records, billing, coordination or customer orders, then building a
          focused system around those requirements.
        </p>
      </Section>
      <Section label="Client Projects Showcase">
        <Rows
          items={[
            [
              "Ranga Farms — ERP System",
              "Agriculture and farm operations. Designed and built a stock management and billing system around how the business already worked.",
              "Read the Case Study",
              rangaFarmsCaseStudy,
            ],
            [
              "Sivakami Traders — ERP and Billing System",
              "An ERP and billing system for trading operations.",
            ],
            [
              "ICC Industries — HR Teams Application",
              "An application for HR and team workflows.",
            ],
            [
              "Ranga Estates — Plot and Crop Resource Planning and Billing System",
              "Estate and agricultural management. Built a plot-by-plot and crop resource planning and billing system.",
            ],
            [
              "Dev Estates — Plot and Crop Management and Billing System",
              "A plot and crop management and billing system for estate operations.",
            ],
            [
              "TripArro — API Integration and Automation",
              "API integration and workflow automation.",
            ],
            [
              "Kovai Home Foods — E-commerce Website",
              "An e-commerce website for food and retail commerce.",
            ],
          ]}
        />
      </Section>
      <Section
        id="ranga-farms"
        label="Ranga Farms Case Study"
        title="A stock management and billing system."
      >
        <p>
          A conversation about stock and billing led to a system built around
          how the business already worked.
        </p>
      </Section>
      <Closing
        title="Have a project in mind?"
        href={contact + "?topic=product"}
      />
    </>
  );
}
