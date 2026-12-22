import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, services } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/solutions/embedded-vision");
export default function EmbeddedVision() {
  return (
    <>
      <Intro
        label="Embedded Vision"
        title="Connecting physical sensing, edge devices and vision."
      >
        <p>
          Embedded hardware, connected sensors and edge intelligence built for
          physical operational environments.
        </p>
      </Intro>
      <Section label="Overview">
        <p>
          Physical workplaces, equipment and entry points often rely on manual
          checks or isolated hardware. Our embedded vision solutions bring
          together firmware, sensors, hardware prototypes and edge processing so
          physical events integrate cleanly with software systems.
        </p>
      </Section>
      <Section label="Our Capabilities">
        <p>
          Potential project scope, subject to technical review and agreement.
        </p>
        <Rows
          items={[
            [
              "Embedded Systems & Firmware",
              "Bare-metal, RTOS and embedded Linux development.",
            ],
            [
              "Controller Integration",
              "Identify controller interfaces and communication requirements.",
            ],
            [
              "Internet of Things",
              "Connected devices, sensor integration and remote monitoring.",
            ],
            [
              "AIoT & Edge Intelligence",
              "On-device intelligence, edge AI and computer vision.",
            ],
            [
              "Operational Monitoring",
              "Explore monitoring of physical events and device status.",
            ],
            [
              "Hardware Design & Prototyping",
              "Circuit design, PCB development and hardware prototyping.",
            ],
          ]}
        />
      </Section>
      <Section label="Industry Applications">
        <p>
          Potential application areas include access and attendance systems,
          queue and facility monitoring, connected industrial equipment and
          edge-sensing prototypes.
        </p>
        <div className="actions">
          <Action variant="text" href={services[2][1]}>
            Hardware Engineering Services
          </Action>
          <Action variant="text" href={services[3][1]}>
            Embedded Systems Services
          </Action>
        </div>
      </Section>
      <Section label="Business Impact">
        <p>
          Intended to bring timely operational visibility and automated sensing
          to physical environments without relying on manual logs.
        </p>
      </Section>
      <Closing
        title="What needs to work better?"
        href={contact + "?topic=embedded"}
      />
    </>
  );
}
