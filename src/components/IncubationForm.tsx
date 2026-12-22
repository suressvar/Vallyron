"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  maxIdeaDescription,
  stages,
  validateIncubation,
  type IncubationIssue,
} from "@/content/incubation";
import { resources } from "@/content/navigation";
import s from "./EnquiryForm.module.css";

export function IncubationForm({ enabled }: { enabled: boolean }) {
  const [errors, setErrors] = useState<IncubationIssue>({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const attempt = useRef<{ body: string; key: string } | null>(null);
  const inFlight = useRef(false);

  function attributes(key: keyof IncubationIssue) {
    return {
      id: "idea-" + key,
      name: key,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? "idea-" + key + "-error" : undefined,
    };
  }

  function error(key: keyof IncubationIssue) {
    return (
      errors[key] && (
        <span id={"idea-" + key + "-error"} className={s.error}>
          {errors[key]}
        </span>
      )
    );
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || !enabled) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const input = {
      ...Object.fromEntries(values),
      consent: values.has("consent"),
    };
    const issues = validateIncubation(input).errors;
    setErrors(issues);
    if (Object.keys(issues).length) {
      setStatus("Check the highlighted fields.");
      requestAnimationFrame(() =>
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    const body = JSON.stringify(input);
    if (attempt.current?.body !== body) {
      attempt.current = { body, key: crypto.randomUUID() };
    }
    inFlight.current = true;
    setBusy(true);
    setStatus("Submitting idea…");
    try {
      const response = await fetch("/api/incubation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": attempt.current.key,
        },
        body,
        signal: AbortSignal.timeout(12000),
      });
      if (response.status === 429) {
        setStatus("Too many attempts. Try again in a minute.");
        return;
      }
      if (response.status === 202) {
        setStatus(
          "Delivery is not yet confirmed. Retry the same submission to check its status.",
        );
        return;
      }
      if (response.status === 409) {
        setStatus(
          "This submission conflicts with an earlier attempt. Please review your details.",
        );
        return;
      }
      if (!response.ok || (await response.json()).sent !== true)
        throw new Error("Delivery failed");
      setSent(true);
      setStatus("Thank you. Your idea has been submitted for review.");
    } catch {
      setStatus("Your submission could not be sent. Please try again.");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <form className={s.form} method="post" noValidate onSubmit={submit}>
      <noscript>
        <p>Enable JavaScript to submit this form securely.</p>
        <style>{"form fieldset { display: none !important; }"}</style>
      </noscript>
      <p>
        Do not submit confidential intellectual property, trade secrets or
        sensitive personal information.
      </p>
      {!enabled && (
        <p role="status">
          Online idea submissions are currently unavailable because the
          receiving channel is not configured.
        </p>
      )}
      {!sent && (
        <fieldset disabled={!enabled || busy}>
          <legend>Fields are required unless marked optional.</legend>
          <div className={s.pair}>
            <div>
              <label htmlFor="idea-name">Full name</label>
              <input
                {...attributes("name")}
                type="text"
                autoComplete="name"
                required
                maxLength={120}
              />
              {error("name")}
            </div>
            <div>
              <label htmlFor="idea-email">Email address</label>
              <input
                {...attributes("email")}
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
              {error("email")}
            </div>
          </div>
          <div>
            <label htmlFor="idea-stage">Current idea stage (optional)</label>
            <select {...attributes("stage")} defaultValue="">
              <option value="">Select a stage (optional)</option>
              {stages.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            {error("stage")}
          </div>
          <div>
            <label htmlFor="idea-description">
              Brief description of the idea
            </label>
            <textarea
              {...attributes("description")}
              required
              rows={5}
              maxLength={maxIdeaDescription}
            />
            {error("description")}
          </div>
          <div>
            <div className={s.consent}>
              <input type="checkbox" {...attributes("consent")} required />
              <label htmlFor="idea-consent">
                I give permission for Vallyron to contact me regarding this
                submission, as described in the{" "}
                <Link
                  href={resources + "#privacy"}
                  target="_blank"
                  rel="noopener"
                >
                  Privacy Policy<span> (opens in a new tab)</span>
                </Link>
                .
              </label>
            </div>
            {error("consent")}
          </div>
          <button type="submit">{busy ? "Submitting…" : "Submit Idea"}</button>
        </fieldset>
      )}
      <p role="status">{status}</p>
    </form>
  );
}
