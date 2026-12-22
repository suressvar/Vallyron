import { Closing, Intro, Rows, Section } from "@/components/Structure";
import { services } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/company/about-us");
export default function AboutUs() {
  return (
    <>
      <Intro label="About Us" title="A company built by builders.">
        <p>
          Vallyron Technologies works across software engineering, artificial
          intelligence, hardware engineering and embedded systems from
          Coimbatore, India.
        </p>
      </Intro>
      <Section label="Who We Are">
        <p>
          Many real-world operational problems do not stay neatly inside a
          single technical discipline. A billing bottleneck may need custom
          software; a physical entry or queue problem may require RFID hardware,
          embedded firmware and a web interface working together.
        </p>
        <p>
          Vallyron works across all four disciplines so the technical approach
          can follow the actual problem. We begin by learning how the work is
          done today, then build systems the people doing that work can rely on.
        </p>
      </Section>
      <Section label="Mission and Vision">
        <p>
          Our mission is to make technology useful and accessible through
          thoughtful engineering. Our vision is to build products and systems
          that create lasting value in digital and physical work.
        </p>
      </Section>
      <Section label="Areas of Focus">
        <Rows
          items={[
            [
              "Software Engineering",
              "Websites, custom applications, billing, stock and operational systems built around team workflows.",
              "Explore Software Engineering",
              services[0][1],
            ],
            [
              "Artificial Intelligence",
              "Practical AI features, assistants and retrieval workflows built with clear verification criteria.",
              "Explore Artificial Intelligence",
              services[1][1],
            ],
            [
              "Hardware Engineering",
              "Electronic circuit design, PCB prototyping and physical device integration.",
              "Explore Hardware Engineering",
              services[2][1],
            ],
            [
              "Embedded Systems",
              "Firmware, microcontroller systems and connected-device communication.",
              "Explore Embedded Systems",
              services[3][1],
            ],
          ]}
        />
      </Section>
      <Section label="Our Values">
        <Rows
          items={[
            [
              "Curiosity",
              "Ask better questions before settling on a technical answer.",
            ],
            [
              "Clarity",
              "Make the problem, the trade-offs and the next step understandable.",
            ],
            [
              "Precision",
              "Care about the details that determine whether a system works reliably in practice.",
            ],
            [
              "Responsibility",
              "Consider the people who will use, operate and maintain what we build.",
            ],
            [
              "Progress",
              "Learn honestly from each engagement and keep improving our engineering craft.",
            ],
          ]}
        />
      </Section>
      <Closing title="Tell us what needs to work." />
    </>
  );
}
