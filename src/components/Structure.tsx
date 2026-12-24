/*
 * From Uiverse.io by Javierrocadev - https://uiverse.io/Javierrocadev/fuzzy-rabbit-3
 * MIT License, Copyright (c) Javierrocadev (Javier Roca)
 *
 * Adapted for Vallyron Technologies' primary Let's Build (solid) Action link
 * with content layered cleanly above the animated glow orbs.
 */
import Link from "next/link";
import { contact } from "@/content/navigation";
import styles from "./Structure.module.css";

export function Action({
  href = contact,
  children = "Let's Build",
  variant = "solid",
}: {
  href?: string;
  children?: React.ReactNode;
  variant?: "solid" | "outline" | "text";
}) {
  return (
    <Link className={styles[variant]} href={href}>
      <span className={styles.actionText}>{children}</span>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="M3 12h17m-7-7 7 7-7 7" />
      </svg>
    </Link>
  );
}
export function Intro({
  id,
  label,
  title,
  children,
}: {
  id?: string;
  label: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div id={id} className={styles.intro}>
      <p className={styles.label}>{label}</p>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
export function Section({
  id,
  label,
  title,
  children,
  after,
}: {
  id?: string;
  label: string;
  title?: string;
  children: React.ReactNode;
  after?: React.ReactNode;
}) {
  return (
    <section id={id} className={styles.section}>
      {title ? (
        <p className={styles.label}>{label}</p>
      ) : (
        <h2 className={styles.side}>{label}</h2>
      )}
      <div className={styles.content}>
        {title && <h2>{title}</h2>}
        {children}
      </div>
      {after && <div className={styles.sectionAfter}>{after}</div>}
    </section>
  );
}
export function Closing({
  id,
  title,
  children,
  label,
  href,
}: {
  id?: string;
  title: string;
  children?: React.ReactNode;
  label?: string;
  href?: string;
}) {
  return (
    <section id={id} className={styles.closing}>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <Action href={href}>{label}</Action>
    </section>
  );
}
export function Rows({
  items,
}: {
  items: readonly (readonly [string, string, string?, string?])[];
}) {
  return (
    <dl className={styles.rows}>
      {items.map(([name, desc, label, href]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>
            {desc}
            {label && (
              <div>
                <Action variant="text" href={href}>
                  {label}
                </Action>
              </div>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
