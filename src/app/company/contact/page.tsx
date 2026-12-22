import { Intro, Section } from "@/components/Structure";
import { EnquiryForm } from "@/components/EnquiryForm";
import { deliveryEnabled } from "@/lib/delivery";
import { pageMeta } from "@/config/site";
import { isTopic } from "@/content/enquiry";
export const metadata = pageMeta("/company/contact");
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string | string[] }>;
}) {
  const { topic } = await searchParams;
  const selected = typeof topic === "string" && isTopic(topic) ? topic : "";
  return (
    <>
      <Intro label="Contact Us" title="Tell us what needs to work.">
        <p>Share an early idea, a business challenge or a detailed brief.</p>
      </Intro>
      <Section label="Project enquiry">
        <EnquiryForm
          key={selected}
          topic={selected}
          enabled={deliveryEnabled()}
        />
      </Section>
      <Section label="Location">
        <p>Coimbatore, India</p>
      </Section>
    </>
  );
}
