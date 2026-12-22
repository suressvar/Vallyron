"use client";
import { Intro, Action } from "@/components/Structure";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <Intro label="Page error" title="This page could not load.">
      <div className="actions">
        <button onClick={reset}>Try again</button>
        <Action variant="text" href="/">
          Go Home
        </Action>
      </div>
    </Intro>
  );
}
