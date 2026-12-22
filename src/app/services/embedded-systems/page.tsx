import { Action, Closing, Intro, Rows, Section } from "@/components/Structure";
import { contact, clientProjects } from "@/content/navigation";
import { pageMeta } from "@/config/site";
export const metadata = pageMeta("/services/embedded-systems");
export default function EmbeddedSystemsService() {
  return (
    <>
      <Intro
        label="Embedded Systems"
        title="Make the physical and digital work together."
      >
        <p>
          Embedded firmware, microcontroller systems and connected-device logic
          that sense, respond, communicate or control a process.
        </p>
      </Intro>
      <Section label="Service Overview">
        <p>
          Embedded systems sit between physical hardware and higher-level
          software. We write dependable firmware for dedicated controllers and
          connected devices so sensor readings, timing-sensitive controls and
          network messages behave predictably under real operating conditions.
        </p>
      </Section>
      <Section label="Challenges We Address">
        <Rows
          items={[
            [
              "Unreliable device communication",
              "Dropped readings, noisy bus lines or devices that fail to recover cleanly after a power or network loss.",
            ],
            [
              "Resource-constrained hardware",
              "Fitting sensing, control and communication reliably within limited microcontroller memory and power budgets.",
            ],
            [
              "Hardware-software mismatch",
              "Firmware written without clear timing or protocol alignment with the backend software receiving the data.",
            ],
          ]}
        />
      </Section>
      <Section label="Embedded Capabilities">
        <p>
          Potential project scope, subject to technical review and agreement.
        </p>
        <Rows
          items={[
            [
              "Firmware Development",
              "Structured C and C++ firmware for bare-metal and RTOS-based microcontrollers.",
            ],
            [
              "Microcontroller Programming",
              "Peripheral drivers, interrupts, timers and low-power state management.",
            ],
            [
              "IoT and Connected Devices",
              "Telemetry, device provisioning and reliable message exchange with host servers.",
            ],
            [
              "Sensor and Actuator Integration",
              "Reading analogue and digital sensors and driving relays, motors or displays safely.",
            ],
            [
              "Device Communication",
              "Implementing UART, SPI, I2C, CAN, Wi-Fi and Ethernet communication paths.",
            ],
            [
              "Embedded Vision",
              "Integrating camera modules and lightweight edge processing for visual sensing tasks.",
            ],
            [
              "Device Testing and Debugging",
              "Logic inspection, serial diagnostics and fault-recovery testing on target hardware.",
            ],
            [
              "Real-time Processing",
              "Deterministic task scheduling where timing constraints require predictable response.",
            ],
          ]}
        />
      </Section>
      <Section label="Technology Ecosystem">
        <p>
          Depending on performance, connectivity and cost constraints, the scope
          can involve working with suitable controller platforms; the choice may
          include bare-metal, RTOS and embedded Linux environments.
        </p>
      </Section>
      <Section label="System Architecture">
        <Rows
          items={[
            [
              "Inputs",
              "Physical sensors, RFID/biometric readers, switches and camera modules.",
            ],
            [
              "Firmware and Processing",
              "Filtering, state machines, local control logic and fault handling on the controller.",
            ],
            [
              "Communications",
              "Wired buses (UART, SPI, I2C, CAN) and network links to local gateways or cloud APIs.",
            ],
            [
              "Outputs",
              "Actuators, indicators, local displays and structured event records for software applications.",
            ],
          ]}
        />
      </Section>
      <Section label="Embedded Development Process">
        <Rows
          items={[
            [
              "01 – Interface Specification",
              "Define inputs, outputs, timing requirements and communication protocols.",
            ],
            [
              "02 – Board Bring-Up",
              "Verify clocks, power rails, pin mappings and peripheral responses on the target board.",
            ],
            [
              "03 – Firmware Implementation",
              "Build modular drivers, control loops and communication handlers.",
            ],
            [
              "04 – Integration and Stress Testing",
              "Test reconnection, invalid inputs, power cycling and host software exchange.",
            ],
            [
              "05 – Handover",
              "Deliver source code, build instructions and flashing/diagnostic procedures.",
            ],
          ]}
        />
      </Section>
      <Section label="Connectivity and Integration">
        <p>
          Connected devices must handle intermittent networks gracefully. We
          structure telemetry formats, retry behaviour and local buffering so
          temporary connectivity drops do not silently corrupt device state or
          lose critical events.
        </p>
      </Section>
      <Section label="Practical Applications">
        <ul>
          <li>
            Connected sensor nodes for environmental or facility monitoring
          </li>
          <li>Access, attendance and queue-control firmware</li>
          <li>Automated control prototypes for equipment and processes</li>
          <li>Edge camera and embedded vision proof-of-concept units</li>
        </ul>
      </Section>
      <Section label="Testing and Reliability">
        <p>
          Testing covers peripheral verification, watchdog recovery, boundary
          inputs and sustained operation on the bench before field trials.
        </p>
      </Section>
      <Section label="Frequently Asked Questions">
        <div>
          <details>
            <summary>Which microcontroller platforms do you support?</summary>
            <p>
              We commonly work with ESP32, STM32 and Arduino-compatible
              platforms, and evaluate other controllers based on project
              requirements.
            </p>
          </details>
          <details>
            <summary>
              Can you write firmware for hardware we already designed?
            </summary>
            <p>
              Yes. We review your schematics, datasheets and pinouts first to
              confirm hardware readiness before scoping the firmware work.
            </p>
          </details>
          <details>
            <summary>
              Do you also build the backend or dashboard that receives device
              data?
            </summary>
            <p>
              Yes. Our software engineering team builds the APIs and interfaces
              that display and act on device data.
            </p>
          </details>
          <details>
            <summary>
              How is firmware handed over at the end of a project?
            </summary>
            <p>
              You receive the firmware source code, build configuration and
              documentation for flashing and diagnostics.
            </p>
          </details>
        </div>
        <div className="actions">
          <Action variant="text" href={clientProjects}>
            Explore Client Projects
          </Action>
          <Action variant="text" href={contact + "?topic=embedded"}>
            Discuss an Embedded Project
          </Action>
        </div>
      </Section>
      <Closing
        title="Tell us the outcome. We will discuss the approach."
        href={contact + "?topic=embedded"}
      />
    </>
  );
}
