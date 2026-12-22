import { Closing, Intro, Rows, Section } from "@/components/Structure";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/company/leadership");
export default function Leadership() {
  return (
    <>
      <Intro label="Leadership" title="Leaders and team.">
        <p>
          The founders and executive leadership guiding Vallyron Technologies in
          Coimbatore, India.
        </p>
      </Intro>
      <Section label="Leadership Introduction">
        <p>
          Vallyron is led by founders and operational leaders focused on
          practical engineering, clear scoping and dependable project delivery
          across software, AI and hardware.
        </p>
      </Section>
      <Section label="Our Founders">
        <Rows
          items={[
            ["Sree Hariharan", "Founder and President"],
            ["Suressvar", "Chief Executive Officer"],
          ]}
        />
      </Section>
      <Section label="Team">
        <Rows
          items={[
            ["Harshavardhan Gupta A", "Chief Operating Officer"],
            ["Thejas", "Team member"],
          ]}
        />
      </Section>
      <Closing title="Want to work with our team?" />
    </>
  );
}
