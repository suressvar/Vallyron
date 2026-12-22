import Link from "next/link";
import { footer } from "@/content/navigation";
import { Action } from "./Structure";
import { WordmarkReveal } from "./WordmarkReveal";
import s from "./Footer.module.css";
export function Footer() {
  return (
    <footer className={s.footer}>
      <div className="wrap">
        <nav aria-label="Footer">
          {footer.map(({ label, items }) => (
            <div key={label}>
              <h2>{label}</h2>
              {items?.map(([name, href]) => (
                <Link key={href} href={href}>
                  {name}
                </Link>
              ))}
            </div>
          ))}
          <div>
            <h2>Let’s Talk</h2>
            <p>The next useful idea starts with a conversation.</p>
            <Action variant="text" />
          </div>
        </nav>
        <WordmarkReveal />
        <div className={s.bottom}>
          <span>© 2026 Vallyron Technologies</span>
          <span>Coimbatore, India · IST</span>
        </div>
      </div>
    </footer>
  );
}
