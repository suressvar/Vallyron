import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, clientProjects } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/services/artificial-intelligence");
export default function ArtificialIntelligenceService() {
  return (
    <>
      <Intro label="Artificial Intelligence" title="AI with a clear job to do.">
        <p>
          AI that helps people find answers and complete structured tasks. We
          define how results will be checked before we build.
        </p>
      </Intro>
      <Section label="Service Overview">
        <p>
          Adding AI to a business process only helps when the task is well
          defined, the underlying information is reliable and there is a clear
          way to verify outputs. We focus on practical AI features that reduce
          routine lookup and intake work without introducing unverified guesses
          into critical decisions.
        </p>
      </Section>
      <Section label="Challenges We Address">
        <Rows
          items={[
            [
              "Repeated enquiries",
              "Teams spending hours answering the same customer or operational questions from existing documents.",
            ],
            [
              "Scattered internal knowledge",
              "Useful policies, manuals or records buried across files where staff struggle to locate answers quickly.",
            ],
            [
              "Unstructured intake",
              "Free-text messages, forms or requests that require manual sorting before they can be acted upon.",
            ],
          ]}
        />
      </Section>
      <Section label="AI Capabilities">
        <p>
          Potential project scope, subject to technical review and agreement.
        </p>
        <Rows
          items={[
            [
              "Generative AI",
              "Applied text generation and summarisation constrained to clear operational tasks.",
            ],
            [
              "AI Agents and Assistants",
              "Chatbots and task assistants designed to answer routine questions and guide user workflows.",
            ],
            [
              "Machine Learning",
              "Prediction and classification models where structured historical data supports measurable evaluation.",
            ],
            [
              "Computer Vision",
              "Visual inspection, detection and recognition capabilities for structured image or camera inputs.",
            ],
            [
              "Natural Language Processing",
              "Extracting structure, intent and key fields from unstructured text enquiries and documents.",
            ],
            [
              "Retrieval-Augmented Generation",
              "Grounding model responses in verified internal documents so answers stay tied to source material.",
            ],
            [
              "Speech Technologies",
              "Speech-to-text and voice interfaces where spoken input improves accessibility or field usability.",
            ],
            [
              "AI Integration",
              "Connecting AI services cleanly into existing web applications, internal tools and APIs.",
            ],
          ]}
        />
      </Section>
      <Section label="Technology Ecosystem">
        <p>
          We select language models, embedding pipelines, retrieval stores and
          application APIs based on latency, privacy requirements and task
          complexity rather than tying systems to a single vendor unnecessarily.
        </p>
      </Section>
      <Section label="AI Development Process">
        <Rows
          items={[
            [
              "01 – Task Definition",
              "Clarify what the AI component should do, what it must not do and how success will be measured.",
            ],
            [
              "02 – Data and Source Check",
              "Inspect available documents, records and edge cases before selecting an approach.",
            ],
            [
              "03 – Model and Retrieval Design",
              "Choose appropriate models, prompts or retrieval pipelines with clear fallback behaviour.",
            ],
            [
              "04 – Evaluation",
              "Test responses against representative queries, failure cases and accuracy boundaries.",
            ],
            [
              "05 – Integration and Monitoring",
              "Deploy into the target workflow with human review paths where needed.",
            ],
          ]}
        />
      </Section>
      <Section label="AI Integration">
        <p>
          AI components rarely operate in isolation. We integrate them into
          existing interfaces, enquiry workflows and internal dashboards with
          clear loading, timeout and fallback handling when a model cannot
          answer reliably.
        </p>
      </Section>
      <Section label="Practical Applications">
        <ul>
          <li>Customer question chatbots grounded in approved documentation</li>
          <li>
            Internal knowledge assistance for operations and support teams
          </li>
          <li>Enquiry triage and structured intake routing</li>
          <li>AI-assisted features within custom software products</li>
        </ul>
      </Section>
      <Section label="Responsible AI">
        <p>
          AI systems can produce plausible but incorrect outputs if left
          unchecked. We treat accuracy limits, data privacy and human oversight
          as engineering requirements from the start, ensuring sensitive data is
          not exposed unnecessarily and critical decisions retain human review.
        </p>
      </Section>
      <Section label="Frequently Asked Questions">
        <div>
          <details>
            <summary>When is AI the wrong choice for a problem?</summary>
            <p>
              When deterministic rules, simple search or a structured form solve
              the problem more reliably and at lower cost, we recommend those
              instead.
            </p>
          </details>
          <details>
            <summary>How do you reduce incorrect AI answers?</summary>
            <p>
              By grounding responses in verified source documents, defining
              strict boundaries for what the system answers and testing against
              real edge cases before release.
            </p>
          </details>
          <details>
            <summary>Can AI be added to an existing application?</summary>
            <p>
              Yes, provided the existing system has suitable APIs or data
              access. We assess integration feasibility during scoping.
            </p>
          </details>
          <details>
            <summary>How is data privacy handled?</summary>
            <p>
              We review what data is sent to any model, minimise unnecessary
              personal details and configure server-side credentials securely.
            </p>
          </details>
        </div>
        <div className="actions">
          <Action variant="text" href={clientProjects}>
            Explore Client Projects
          </Action>
          <Action variant="text" href={contact + "?topic=ai"}>
            Discuss an AI Project
          </Action>
        </div>
      </Section>
      <Closing
        title="Tell us the outcome. We will discuss the approach."
        href={contact + "?topic=ai"}
      />
    </>
  );
}
