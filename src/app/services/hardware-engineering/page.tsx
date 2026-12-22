import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, clientProjects } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/services/hardware-engineering");
export default function HardwareEngineeringService() {
  return (
    <>
      <Intro
        label="Hardware Engineering"
        title="Hardware that connects technology to the physical world."
      >
        <p>
          Electronic design, prototyping and physical device integration for
          access, attendance, tracking and waiting-line systems.
        </p>
      </Intro>
      <Section label="Service Overview">
        <p>
          Many operational problems happen at physical entry points, counters
          and work floors rather than inside a browser. We design circuits,
          assemble hardware prototypes and integrate physical readers, sensors
          and controllers with the software teams use to manage them.
        </p>
      </Section>
      <Section label="Challenges We Address">
        <Rows
          items={[
            [
              "Manual entry and attendance logs",
              "Paper registers at gates and workplaces that are slow to verify and hard to reconcile.",
            ],
            [
              "Disorganised waiting lines",
              "Physical queues without clear turn tracking or status visibility for visitors and staff.",
            ],
            [
              "Disconnected physical devices",
              "Standalone hardware units that cannot pass operational events reliably into business software.",
            ],
          ]}
        />
      </Section>
      <Section label="Hardware Capabilities">
        <p>
          Potential project scope, subject to technical review and agreement.
        </p>
        <Rows
          items={[
            [
              "Electronic Circuit Design",
              "Schematic design covering power regulation, signal conditioning, protection and peripheral interfaces.",
            ],
            [
              "PCB Design and Prototyping",
              "Multi-layer board layout and prototype assembly prepared for bench evaluation.",
            ],
            [
              "Hardware Prototyping",
              "Functional proof-of-concept builds to validate physical form, wiring and component behaviour.",
            ],
            [
              "Component Selection",
              "Evaluating microcontrollers, readers, sensors and power components for availability and cost.",
            ],
            [
              "Sensor and Module Integration",
              "Integrating RFID readers, biometric modules, displays and environmental sensors.",
            ],
            [
              "Hardware–Software Integration",
              "Bridging physical device events to local controllers, desktop tools or web backends.",
            ],
            [
              "Testing and Troubleshooting",
              "Bench verification, signal inspection and fault isolation across prototype builds.",
            ],
          ]}
        />
      </Section>
      <Section label="Technology Ecosystem">
        <p>
          Work spans RFID and biometric identification modules, microcontroller
          boards, display and indicator interfaces, power stages and standard
          wired or wireless communication buses.
        </p>
      </Section>
      <Section label="Hardware Development Process">
        <Rows
          items={[
            [
              "01 – Requirements and Environment",
              "Define physical constraints, power availability, environment and software integration needs.",
            ],
            [
              "02 – Component Selection",
              "Select compatible sensors, controllers and modules based on availability and reliability.",
            ],
            [
              "03 – Schematic and PCB Layout",
              "Design the circuit and board layout for prototype fabrication and assembly.",
            ],
            [
              "04 – Prototype Bring-Up",
              "Assemble, power on and test each subsystem incrementally on the bench.",
            ],
            [
              "05 – System Integration",
              "Connect the hardware prototype with firmware and host software for end-to-end verification.",
            ],
          ]}
        />
        <p>
          Note: Our hardware engagements focus on engineering design and
          functional prototypes rather than high-volume factory manufacturing.
        </p>
      </Section>
      <Section label="Hardware–Software Integration">
        <p>
          Physical hardware is most useful when its events appear cleanly in
          daily software. Because Vallyron builds both hardware prototypes and
          application software, interface protocols and data formats are
          designed together rather than patched afterwards.
        </p>
      </Section>
      <Section label="Practical Applications">
        <ul>
          <li>RFID tagging and item or personnel identification</li>
          <li>Biometric access and attendance recording units</li>
          <li>Queue management counters and turn displays</li>
          <li>
            Custom sensor and controller prototypes for operational setups
          </li>
        </ul>
      </Section>
      <Section label="Project Deliverables">
        <ul>
          <li>Bill of materials and component specifications</li>
          <li>Circuit schematics and PCB layout files</li>
          <li>Assembled and bench-tested hardware prototype</li>
          <li>Pinout, wiring and software integration documentation</li>
        </ul>
      </Section>
      <Section label="Testing and Reliability">
        <p>
          Each prototype undergoes functional bench testing covering power
          stability, interface communication and repeated operational cycles
          before handover. Where regulatory compliance or third-party lab
          testing is required for commercial deployment, those requirements are
          scoped separately.
        </p>
      </Section>
      <Section label="Frequently Asked Questions">
        <div>
          <details>
            <summary>
              Do you handle mass manufacturing as well as prototypes?
            </summary>
            <p>
              We focus on circuit design, PCB prototyping and functional
              integration. Production manufacturing and enclosure requirements
              must be agreed separately when a design moves past prototyping.
            </p>
          </details>
          <details>
            <summary>
              Can you integrate off-the-shelf RFID or biometric readers?
            </summary>
            <p>
              Yes. Where existing commercial readers meet the requirement, we
              integrate them directly with custom controllers or software rather
              than redesigning hardware unnecessarily.
            </p>
          </details>
          <details>
            <summary>Who owns the schematics and PCB designs?</summary>
            <p>
              Design and intellectual property ownership terms are agreed in
              writing before project work begins.
            </p>
          </details>
          <details>
            <summary>
              Can you build both the hardware and the software dashboard?
            </summary>
            <p>
              Yes. Combining hardware engineering with software and embedded
              development is a core part of how we work.
            </p>
          </details>
        </div>
        <div className="actions">
          <Action variant="text" href={clientProjects}>
            Explore Client Projects
          </Action>
          <Action variant="text" href={contact + "?topic=hardware"}>
            Discuss a Hardware Project
          </Action>
        </div>
      </Section>
      <Closing
        title="Tell us the outcome. We will discuss the approach."
        href={contact + "?topic=hardware"}
      />
    </>
  );
}
