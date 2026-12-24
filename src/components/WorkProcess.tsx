/*
 * From Uiverse.io by joe-watson-sbf - https://uiverse.io/joe-watson-sbf/rude-shrimp-21
 * MIT License, Copyright (c) joe-watson-sbf (Joseph Watzson)
 *
 * Adapted for Vallyron Technologies' How We Work section to apply the
 * flex-expansion and label-rotation animation while preserving all original
 * content, typography, and color tokens.
 */
"use client";

import { useState } from "react";
import styles from "./WorkProcess.module.css";

type Step = {
  title: string;
  description: string;
  focus: string;
  topics: readonly string[];
};

export function WorkProcess({ steps }: { steps: readonly Step[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="how-we-work"
      aria-labelledby="process-heading"
      className={styles.process}
    >
      <p className={styles.label}>How We Work</p>
      <h2 id="process-heading">Understand first. Build with purpose.</h2>
      <div className={styles.steps} role="group" aria-label="Process stages">
        {steps.map(({ title, description, focus, topics }, index) => {
          const isActive = activeIndex === index;
          const tabId = `process-tab-${index}`;
          const panelId = `process-panel-${index}`;

          return (
            <div
              key={title}
              className={styles.step}
              data-active={isActive}
              onMouseEnter={() => {
                if (
                  matchMedia("(min-width: 54rem) and (hover: hover)").matches
                ) {
                  setActiveIndex(index);
                }
              }}
            >
              <button
                id={tabId}
                type="button"
                aria-expanded={isActive}
                aria-controls={panelId}
                className={styles.trigger}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  let next = -1;
                  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                    next = (index + 1) % steps.length;
                  } else if (
                    event.key === "ArrowLeft" ||
                    event.key === "ArrowUp"
                  ) {
                    next = (index - 1 + steps.length) % steps.length;
                  } else if (event.key === "Home") {
                    next = 0;
                  } else if (event.key === "End") {
                    next = steps.length - 1;
                  }
                  if (next >= 0) {
                    event.preventDefault();
                    setActiveIndex(next);
                    document.getElementById(`process-tab-${next}`)?.focus();
                  }
                }}
              >
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.titleWrap}>
                  <span className={styles.title}>{title}</span>
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={tabId}
                className={styles.panelWrap}
              >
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
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
