import { Closing, Intro, Section } from "@/components/Structure";
import { StoriesFilter } from "@/components/StoriesFilter";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/company/stories");
export default function Stories() {
  return (
    <>
      <Intro label="Stories" title="How our work began.">
        <p>
          Notes on our company, engineering practices and the client work that
          shaped how we build.
        </p>
      </Intro>
      <Section label="Stories">
        <StoriesFilter />
      </Section>
      <Closing title="Have a challenge of your own?" label="Talk to Us" />
    </>
  );
}
