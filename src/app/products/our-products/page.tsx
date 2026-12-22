import { notFound } from "next/navigation";
import { Action, Closing, Intro, Section } from "@/components/Structure";
import { clientProjects, contact } from "@/content/navigation";
import { pageMeta } from "@/config/site";
import { ourProductsActive } from "@/config/visibility";

export const metadata = {
  ...pageMeta("/products/our-products"),
  robots: { index: false, follow: false },
};

export default function OurProducts() {
  if (!ourProductsActive) notFound();
  return (
    <>
      <Intro
        label="Our Products"
        title="Good products begin with a job worth doing."
      >
        <p>
          We explore product ideas across software, artificial intelligence and
          connected devices, starting with the problem they need to solve.
        </p>
      </Intro>
      <Section label="Product Catalogue">
        <p>
          No products are currently listed for public access. Product details
          and availability will appear here once they are confirmed.
        </p>
        <div className="actions">
          <Action href={clientProjects} variant="text">
            Explore Client Projects
          </Action>
          <Action href="/products/incubation" variant="text">
            Explore Incubation
          </Action>
        </div>
      </Section>
      <Closing
        title="Have a product idea grounded in a real need?"
        label="Discuss the Idea"
        href={contact + "?topic=product"}
      />
    </>
  );
}
