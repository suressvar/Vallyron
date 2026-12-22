import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, services } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/solutions/business-automation");
export default function BusinessAutomation() {
  return (
    <>
      <Intro
        label="Business Automation"
        title="Reduce manual, repetitive work across teams and systems."
      >
        <p>
          Structured automation that connects software tools, routes updates and
          handles routine operational steps reliably.
        </p>
      </Intro>
      <Section label="Overview">
        <p>
          Teams often lose hours each week copying data between enquiry forms,
          spreadsheets, billing tools and external services. Business automation
          removes those manual handoffs while keeping clear records and human
          oversight where decisions matter.
        </p>
      </Section>
      <Section label="Our Capabilities">
        <Rows
          items={[
            [
              "Workflow Automation",
              "Replacing repetitive manual steps with structured, auditable software workflows.",
            ],
            [
              "Communication Automation",
              "Automated routing, confirmations and notifications for enquiries and internal updates.",
            ],
            [
              "API and System Automation",
              "Connecting external platforms and internal tools through reliable API pipelines.",
            ],
          ]}
        />
      </Section>
      <Section label="Industry Applications">
        <p>
          Potential application areas include order and enquiry routing, travel
          and service booking integrations, inventory alerts and recurring
          administrative reporting.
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
          Intended to reduce manual transcription errors, shorten response and
          processing times and free staff from repetitive administrative tasks.
        </p>
      </Section>
      <Closing
        title="What needs to work better?"
        href={contact + "?topic=software"}
      />
    </>
  );
}
