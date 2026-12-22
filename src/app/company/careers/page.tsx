import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/company/careers");
export default function Careers() {
  return (
    <>
      <Intro label="Careers" title="Join Vallyron Technologies.">
        <p>
          We work across software engineering, artificial intelligence, hardware
          engineering and embedded systems from Coimbatore, India.
        </p>
      </Intro>
      <Section label="What We Value">
        <p>
          We value builders who take ownership of the problem in front of them,
          communicate clearly and care about how systems behave for the people
          using them.
        </p>
        <Rows
          items={[
            ["Curiosity", "Ask better questions before settling on an answer."],
            ["Clarity", "Make the problem and the next step understandable."],
            [
              "Precision",
              "Care about the details that determine whether a solution works.",
            ],
            [
              "Responsibility",
              "Consider the people who will use and maintain what we build.",
            ],
          ]}
        />
      </Section>
      <Section label="Areas of Opportunity">
        <p>
          Depending on active project needs, potential opportunities fall across
          our four core engineering disciplines:
        </p>
        <ul>
          <li>Software Engineering</li>
          <li>Artificial Intelligence</li>
          <li>Hardware Engineering</li>
          <li>Embedded Systems</li>
        </ul>
      </Section>
      <Section label="Hiring Process">
        <p>
          Our formal hiring process is currently being finalised. Initial
          conversations typically focus on practical problem-solving, past
          engineering work and mutual fit.
        </p>
      </Section>
      <Section label="Open Opportunities">
        <p>
          No open vacancies are listed right now. If you would like to introduce
          yourself and share what you build, you are welcome to reach out.
        </p>
        <Action variant="text" href={contact}>
          Contact Us
        </Action>
      </Section>
      <Closing title="Interested in working together?" />
    </>
  );
}
