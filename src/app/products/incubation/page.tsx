import { Closing, Intro, Rows, Section } from "@/components/Structure";
import { IncubationForm } from "@/components/IncubationForm";
import { deliveryEnabled } from "@/lib/delivery";
import { contact } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const dynamic = "force-dynamic";
export const metadata = pageMeta("/products/incubation");
export default function Incubation() {
  return (
    <>
      <Intro
        label="Incubation"
        title="Exploring ideas from problem to prototype."
      >
        <p>
          How Vallyron evaluates internal engineering concepts and reviews
          collaborative product ideas across software, AI and hardware.
        </p>
      </Intro>
      <Section label="Internal Incubation">
        <p>
          Internal incubation is our structured approach to exploring
          engineering possibilities when we spot a recurring operational
          problem. Rather than rushing into full product builds, we evaluate
          technical feasibility and practical usefulness first.
        </p>
        <Rows
          items={[
            [
              "01 – Discover",
              "Identify a meaningful real-world problem that lacks a clear, practical tool.",
            ],
            [
              "02 – Explore",
              "Examine technical possibilities across software, AI, hardware and embedded systems.",
            ],
            [
              "03 – Validate",
              "Assess operational constraints, user needs and technical feasibility before committing further effort.",
            ],
            [
              "04 – Prototype",
              "Build a focused working prototype to test assumptions under realistic conditions.",
            ],
            [
              "05 – Build",
              "Move into structured system development only when a concept proves genuinely useful.",
            ],
          ]}
        />
      </Section>
      <Section label="Collaborative Incubation">
        <p>
          Businesses, domain specialists and individuals with a grounded problem
          or early product concept may share an overview with us for initial
          evaluation. We look for ideas rooted in clear operational needs where
          our multidisciplinary engineering experience is relevant.
        </p>
        <p>
          Submitting an idea starts an initial review only; it does not
          guarantee acceptance, development or partnership.
        </p>
        <ol>
          <li>Submit a brief overview of your idea through the form below.</li>
          <li>
            Your submission is sent to Vallyron’s configured review channel.
          </li>
          <li>Our team reviews the problem statement and technical fit.</li>
          <li>
            Relevant submitters are contacted for an initial conversation.
          </li>
          <li>
            Potential collaboration structures are discussed if both sides see a
            fit.
          </li>
        </ol>
        <IncubationForm enabled={deliveryEnabled()} />
      </Section>
      <Closing
        title="Have a project ready to scope?"
        href={contact + "?topic=product"}
      />
    </>
  );
}
