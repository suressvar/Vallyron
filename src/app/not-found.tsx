import { Intro, Action } from "@/components/Structure";
export const metadata = { title: "Page not found | Vallyron Technologies" };
export default function NotFound() {
  return (
    <Intro label="404" title="This page is not here.">
      <div className="actions">
        <Action href="/">Go Home</Action>
        <Action variant="text">Contact Us</Action>
      </div>
    </Intro>
  );
}
