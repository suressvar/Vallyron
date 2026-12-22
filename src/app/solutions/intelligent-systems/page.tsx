import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, services } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/solutions/intelligent-systems");
export default function IntelligentSystems() {
  return (
    <>
      <Intro
        label="Intelligent Systems"
        title="AI systems built around verifiable tasks."
      >
        <p>
          AI capabilities designed to answer questions, assist teams and support
          structured business workflows.
        </p>
      </Intro>
      <Section label="Overview">
        <p>
          Intelligent systems are most useful when they help people find
          verified answers faster or structure incoming information without
          replacing human judgment on critical decisions. We design each
          solution around clear evaluation criteria and reliable source data.
        </p>
      </Section>
      <Section label="Our Capabilities">
        <p>
          Potential project scope, subject to technical review and agreement.
        </p>
        <Rows
          items={[
            [
              "Generative AI Solutions",
              "Applied generative workflows with defined boundaries and verification checks.",
            ],
            [
              "AI Agents and Assistants",
              "Chatbots and assistants that answer routine questions and guide users through tasks.",
            ],
            [
              "Machine Learning Systems",
              "Data-driven models tailored to well-defined classification or prediction problems.",
            ],
            [
              "Natural Language Processing",
              "Structuring free-text enquiries, documents and requests into actionable records.",
            ],
            [
              "Retrieval-Augmented Generation",
              "Grounding AI responses in approved internal documents and knowledge bases.",
            ],
            [
              "AI Integration",
              "Adding AI capabilities cleanly into existing applications, APIs and team workflows.",
            ],
          ]}
        />
      </Section>
      <Section label="Industry Applications">
        <p>
          Potential application areas include customer question assistance,
          internal documentation lookup, enquiry triage and AI-supported
          software features.
        </p>
        <Action variant="text" href={services[1][1]}>
          Artificial Intelligence Services
        </Action>
      </Section>
      <Section label="Business Impact">
        <p>
          Intended to reduce routine lookup time and improve response
          consistency while keeping human review and source verification in
          place.
        </p>
      </Section>
      <Closing
        title="What needs to work better?"
        href={contact + "?topic=ai"}
      />
    </>
  );
}
