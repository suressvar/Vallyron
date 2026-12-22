import styles from "./WorkProcess.module.css";

type Step = {
  title: string;
  description: string;
  focus: string;
  topics: readonly string[];
};

export function WorkProcess({ steps }: { steps: readonly Step[] }) {
  return (
    <section
      id="how-we-work"
      aria-labelledby="process-heading"
      className={styles.process}
    >
      <p className={styles.label}>How We Work</p>
      <h2 id="process-heading">Understand first. Build with purpose.</h2>
      <div className={styles.steps}>
        {steps.map(({ title, description, focus, topics }, index) => (
          <details
            key={title}
            name="work-process"
            open={index === 0}
            className={styles.step}
          >
            <summary>
              <h3>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.title}>{title}</span>
              </h3>
            </summary>
            <div className={styles.panel}>
              <p>{description}</p>
              <div className={styles.focus}>
                <p>{focus}</p>
                <ul role="list">
                  {topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
