import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, clientProjects } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/services/software-engineering");
export default function SoftwareEngineeringService() {
  return (
    <>
      <Intro
        label="Software Engineering"
        title="Software built around the way people work."
      >
        <p>
          For teams still relying on paper, spreadsheets or disconnected tools.
          We design and build websites, applications and operational systems
          shaped around daily work.
        </p>
      </Intro>
      <Section label="Service Overview">
        <p>
          Off-the-shelf software often forces a business to change how it
          operates, or leaves staff copying figures between spreadsheets and
          billing tools. We start by learning the actual workflow, then build
          focused software that fits the people using it.
        </p>
        <p>
          Whether the requirement is a clear public website, a custom internal
          application or an integrated billing and stock system, the goal is
          dependable software that remains straightforward to maintain after
          handover.
        </p>
      </Section>
      <Section label="Challenges We Address">
        <Rows
          items={[
            [
              "Manual and scattered records",
              "Stock, billing and operational logs spread across paper registers and separate spreadsheets.",
            ],
            [
              "Disconnected tools",
              "Teams re-entering the same order, customer or inventory details across multiple applications.",
            ],
            [
              "Unclear digital presence",
              "Websites that do not explain what the business offers or guide visitors towards an enquiry.",
            ],
            [
              "Outdated workflows",
              "Existing software that is difficult to update, slow to use or no longer matches current operations.",
            ],
          ]}
        />
      </Section>
      <Section label="Core Capabilities">
        <Rows
          items={[
            [
              "Web Engineering",
              "Accessible, responsive websites built with clear structure, clean markup and fast page delivery.",
            ],
            [
              "Mobile Development",
              "Mobile applications designed around field, warehouse or customer workflows where desktop access is impractical.",
            ],
            [
              "Enterprise Software",
              "Billing, stock management, ERP and internal operational systems tailored to specific business rules.",
            ],
            [
              "API and System Integration",
              "Structured connections between existing software, payment or external services and internal databases.",
            ],
            [
              "Business Automation",
              "Replacing repetitive manual handoffs with reliable, auditable software workflows.",
            ],
            [
              "Software Modernization",
              "Reviewing legacy applications and updating architecture, interfaces or data handling without disrupting daily work.",
            ],
            [
              "Data and Dashboard Development",
              "Operational views and reporting screens that surface stock, billing and activity records clearly when required.",
            ],
            [
              "Maintenance and Support",
              "Post-delivery support, updates and issue resolution agreed in writing before launch.",
            ],
          ]}
        />
      </Section>
      <Section label="Technology Ecosystem">
        <p>
          We select established web, application and database technologies based
          on project requirements, team maintainability and hosting constraints
          rather than chasing short-lived tools.
        </p>
        <ul>
          <li>Modern TypeScript, React and Next.js web architectures</li>
          <li>Relational databases and structured server-side APIs</li>
          <li>REST and webhook integrations for external services</li>
          <li>Automated linting, type checking and browser verification</li>
        </ul>
      </Section>
      <Section label="Development Process">
        <Rows
          items={[
            [
              "01 – Discover",
              "We observe how tasks are handled today and define the operational problem clearly.",
            ],
            [
              "02 – Scope",
              "Features, boundaries, cost and delivery milestones are agreed in writing before development begins.",
            ],
            [
              "03 – Architecture and Design",
              "You review screen flows, data structures and technical decisions prior to implementation.",
            ],
            [
              "04 – Build and Test",
              "Software is built incrementally and tested for validation, security, accessibility and performance.",
            ],
            [
              "05 – Deliver and Handover",
              "We deploy the system, walk your team through daily use and confirm agreed support terms.",
            ],
          ]}
        />
      </Section>
      <Section label="Engineering Principles">
        <Rows
          items={[
            [
              "Maintainable structure",
              "Readable code and clear module boundaries so future updates remain straightforward.",
            ],
            [
              "Server-side protection",
              "Input validation, length limits and credentials kept strictly on the server.",
            ],
            [
              "Usability and accessibility",
              "Keyboard navigation, readable contrast and responsive layouts across desktop and mobile screens.",
            ],
          ]}
        />
      </Section>
      <Section label="Project Deliverables">
        <ul>
          <li>Written scope, feature boundaries and milestone plan</li>
          <li>Interface screens and technical architecture overview</li>
          <li>
            Tested application source code and configuration documentation
          </li>
          <li>Deployment setup and team walkthrough at handover</li>
        </ul>
      </Section>
      <Section label="Frequently Asked Questions">
        <div>
          <details>
            <summary>Can you work with our existing software or data?</summary>
            <p>
              Often, yes. We first inspect how the current system is built, what
              data exports or APIs are available and where integration makes
              sense.
            </p>
          </details>
          <details>
            <summary>
              Do we need technical specifications before talking?
            </summary>
            <p>
              No. Explain how your team handles the work today and where delays
              or errors occur. We help shape the technical scope from there.
            </p>
          </details>
          <details>
            <summary>How are cost and timeline decided?</summary>
            <p>
              Both depend on the agreed features and integrations. You receive a
              written estimate and milestone schedule after scoping.
            </p>
          </details>
          <details>
            <summary>Do you provide support after delivery?</summary>
            <p>
              Yes. Post-delivery support scope and terms are agreed in writing
              before the system goes live.
            </p>
          </details>
        </div>
        <div className="actions">
          <Action variant="text" href={clientProjects}>
            Explore Client Projects
          </Action>
          <Action variant="text" href={contact + "?topic=software"}>
            Discuss a Software Project
          </Action>
        </div>
      </Section>
      <Closing
        title="Tell us the outcome. We will discuss the approach."
        href={contact + "?topic=software"}
      />
    </>
  );
}
