import Image from "next/image";
import { Action, Closing } from "@/components/Structure";
import { JourneyLogos } from "@/components/JourneyLogos";
import { ServiceCarousel } from "@/components/ServiceCarousel";
import { WorkProcess } from "@/components/WorkProcess";
import { faqs, steps, capabilities } from "@/content/home";
import { about, clientProjects } from "@/content/navigation";
import { pageMeta } from "@/config/site";
import styles from "./Home.module.css";

export const metadata = pageMeta("/");
export default function Home() {
  return (
    <>
      <section id="hero" aria-labelledby="hero-heading" className={styles.hero}>
        <p className={styles.label}>Driven by Vision. Powered by Innovation.</p>
        <h1 id="hero-heading">Where Digital Minds Meet Physical Craft.</h1>
        <p>
          We build bespoke IT solutions, hardware and embedded systems,
          alongside purpose-built products engineered to address real-world
          challenges.
        </p>
        <p>
          At Vallyron Technologies, we are dedicated to shaping the future of
          connected intelligence.
        </p>
        <div className="actions">
          <Action />
          <Action href={clientProjects} variant="text">
            Explore Client Projects
          </Action>
        </div>
      </section>
      <section
        id="who-we-are"
        aria-labelledby="who-we-are-heading"
        className={styles.whoWeAre}
      >
        <p className={styles.label}>Who We Are</p>
        <div className={styles.whoBody}>
          <h2 id="who-we-are-heading">
            <span className={styles.line}>
              We don&apos;t just build technology.
            </span>{" "}
            <span className={styles.line}>We engineer possibilities.</span>{" "}
            <span className={styles.line}>
              Innovation drives everything we do.
            </span>{" "}
            <span className={styles.line}>
              Precision defines every solution.
            </span>{" "}
            <span className={styles.line}>Your vision. Our commitment.</span>
          </h2>
          <Action variant="text" href={about}>
            Read Our Story
          </Action>
        </div>
      </section>
      <section
        id="what-we-build"
        aria-labelledby="capabilities-heading"
        className={styles.capabilities}
      >
        <ServiceCarousel
          heading={
            <>
              <p className={styles.label}>What We Build</p>
              <h2 id="capabilities-heading">
                Digital, physical and intelligent systems.
              </h2>
            </>
          }
        >
          {capabilities.map(([name, description, label, href, image]) => (
            <li className={styles.serviceCard} key={href}>
              <Image
                src={image}
                alt=""
                unoptimized
                className={styles.servicePhoto}
              />
              <div className={styles.serviceCopy}>
                <h3>{name}</h3>
                <p>{description}</p>
                <Action href={href} variant="text">
                  {label}
                </Action>
              </div>
            </li>
          ))}
        </ServiceCarousel>
      </section>
      <section
        id="our-journey"
        aria-labelledby="our-journey-heading"
        className={styles.journey}
      >
        <h2 id="our-journey-heading" className={styles.label}>
          Our Journey
        </h2>
        <JourneyLogos />
      </section>
      <WorkProcess steps={steps} />
      <section id="faq" aria-labelledby="faq-heading" className={styles.faq}>
        <h2 id="faq-heading">Frequently Asked Questions</h2>
        {faqs.map(([question, answer], index) => (
          <details key={question} name="homepage-faq" open={index === 0}>
            <summary>
              <span className={styles.faqNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{question}</span>
              <span className={styles.faqToggle} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
      <Closing id="cta" title="What needs to work better?">
        <p>
          Tell us about your idea, process or product. We will start by
          understanding the problem.
        </p>
      </Closing>
    </>
  );
}
