"use client";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  fields,
  validate,
  maxDescription,
  topics,
  types,
  type Issue,
} from "@/content/enquiry";
import { resources } from "@/content/navigation";
import s from "./EnquiryForm.module.css";

export function EnquiryForm({
  topic,
  enabled,
}: {
  topic: keyof typeof topics | "";
  enabled: boolean;
}) {
  const [errors, setErrors] = useState<Issue>({});
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const attempt = useRef<{ body: string; key: string } | null>(null);
  const inFlight = useRef(false);
  function attributes(key: keyof Issue) {
    return {
      id: key,
      name: key,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? key + "-error" : undefined,
    };
  }
  function error(key: keyof Issue) {
    return (
      errors[key] && (
        <span id={key + "-error"} className={s.error}>
          {errors[key]}
        </span>
      )
    );
  }
  function field(key: keyof typeof fields) {
    const f = fields[key];
    return (
      <div key={key}>
        <label htmlFor={key}>{f.label}</label>
        <input
          {...attributes(key)}
          type={f.type}
          autoComplete={f.auto}
          required={key === "email" || key === "name"}
          maxLength={f.max}
        />
        {error(key)}
      </div>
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
      topic,
    };
    const issues = validate(input).errors;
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
    setStatus("Sending enquiry…");
    try {
      const response = await fetch("/api/enquiries", {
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
      setStatus("Thank you. Your enquiry has been sent.");
    } catch {
      setStatus("Your enquiry could not be sent. Please try again.");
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
      {topic && <h3>{topics[topic][0]}</h3>}
      {!enabled && (
        <p role="status">
          Online enquiries are currently unavailable. This form cannot send your
          details.
        </p>
      )}
      {!sent && (
        <fieldset disabled={!enabled || busy}>
          <legend>Fields are required unless marked optional.</legend>
          <div className={s.pair}>
            {field("name")}
            {field("email")}
            {field("phone")}
            {field("company")}
          </div>
          <div>
            <label htmlFor="requirement">Requirement type</label>
            <select
              {...attributes("requirement")}
              required
              defaultValue={topic ? topics[topic][1] : ""}
            >
              <option value="">Choose a type</option>
              {types.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            {error("requirement")}
          </div>
          <div>
            <label htmlFor="description">
              {topic === "support"
                ? "Which project or product is this about, what happened and when?"
                : "What is the problem, who will use the solution, and what would a successful result look like?"}
            </label>
            <textarea
              {...attributes("description")}
              required
              rows={5}
              maxLength={maxDescription}
            />
            {error("description")}
          </div>
          {field("timeline")}
          <div>
            <div className={s.consent}>
              <input type="checkbox" {...attributes("consent")} required />
              <label htmlFor="consent">
                I agree to Vallyron using these details to respond to my
                enquiry, as described in the{" "}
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
          <button type="submit">{busy ? "Sending…" : "Send Enquiry"}</button>
        </fieldset>
      )}
      <p role="status">{status}</p>
    </form>
  );
}
