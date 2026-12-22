import { Intro, Section, Action } from "@/components/Structure";
import { contact } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/company/resources");
export default function Resources() {
  return (
    <>
      <Intro label="Company" title="Resources" />
      <Section id="brand" label="Brand Guidelines">
        <p>
          Porcelain is the website background, with Onyx for text, Soft Linen
          for borders and Burnt Peach for primary actions.
        </p>
        <h3>Brand Colours</h3>
        <ul>
          <li>Burnt Peach: #D97757</li>
          <li>Soft Linen: #E8E6DC</li>
          <li>Soft Linen 2: #F0EEE6</li>
          <li>Onyx: #141413</li>
          <li>Porcelain: #FAF9F5</li>
        </ul>
        <h3>Typography</h3>
        <p>
          Who We Are uses Poppins for its label and Lora for the statement and
          link. The homepage FAQ uses Lora for its heading and questions and
          Poppins for answers. Other sections use system typefaces.
        </p>
      </Section>
      <Section id="terms" label="Terms and Conditions">
        <strong>Draft pending legal review</strong>
        <p>
          This draft describes the intended terms for general website
          information and project enquiries. Final terms, including applicable
          law and usage conditions, are subject to legal review. An enquiry is
          not a project agreement.
        </p>
      </Section>
      <Section id="privacy" label="Privacy Policy">
        <strong>Draft pending legal review</strong>
        <p>
          The enquiry and idea submission forms request contact details and a
          description. When enabled, submissions are forwarded to the configured
          receiver for review. The final privacy notice, retention period and
          privacy contact are not yet approved.
        </p>
      </Section>
      <Section id="support" label="Support">
        <p>
          Tell us which project or product your request concerns, what happened
          and when.
        </p>
        <Action href={contact + "?topic=support"}>Contact Support</Action>
      </Section>
    </>
  );
}
