import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, services } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/solutions/enterprise-solutions");
export default function EnterpriseSolutions() {
  return (
    <>
      <Intro
        label="Enterprise Solutions"
        title="Connected software systems built for daily operations."
      >
        <p>
          Operational software for organisations replacing spreadsheets, paper
          registers or disconnected business tools.
        </p>
      </Intro>
      <Section label="Overview">
        <p>
          As teams grow, fragmented records across stock, billing, customer
          accounts and internal approvals slow down everyday decisions. Our
          enterprise solutions bring those workflows into structured software
          tailored to how your business operates.
        </p>
      </Section>
      <Section label="Our Capabilities">
        <Rows
          items={[
            [
              "Enterprise Resource Planning",
              "Core planning, inventory, plot and operational record systems unified around daily workflows.",
            ],
            [
              "Customer Relationship Management",
              "Structured tracking for enquiries, client accounts, follow-ups and service history.",
            ],
            [
              "Inventory and Billing Systems",
              "Unified stock tracking and billing workflows that keep sales and inventory aligned.",
            ],
            [
              "Custom Enterprise Applications",
              "Internal web and operational applications shaped around specific team responsibilities.",
            ],
            [
              "System Integration",
              "Connecting existing tools, spreadsheets and external services into one reliable data flow.",
            ],
          ]}
        />
      </Section>
      <Section label="Industry Applications">
        <p>
          Potential application areas include trading and distribution,
          agriculture and estate operations, multi-branch retail and internal
          workforce coordination.
        </p>
        <div className="actions">
          <Action variant="text" href="/products/client-projects">
            Explore Client Projects
          </Action>
          <Action variant="text" href={services[0][1]}>
            Software Engineering Services
          </Action>
        </div>
      </Section>
      <Section label="Business Impact">
        <p>
          Intended to reduce manual data re-entry, keep stock and billing
          records consistent and give management clearer visibility into daily
          operations.
        </p>
      </Section>
      <Closing
        title="What needs to work better?"
        href={contact + "?topic=software"}
      />
    </>
  );
}
