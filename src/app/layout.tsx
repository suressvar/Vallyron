import localFont from "next/font/local";
import Link from "next/link";
import { menu, contact } from "@/content/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { absolute, indexable, name } from "@/config/site";
import "@/styles/global.css";
const poppins = localFont({
  src: [
    { path: "../../fonts/Poppins/Poppins-Regular.ttf", weight: "400" },
    { path: "../../fonts/Poppins/Poppins-Medium.ttf", weight: "500" },
    { path: "../../fonts/Poppins/Poppins-SemiBold.ttf", weight: "600" },
    { path: "../../fonts/Poppins/Poppins-Bold.ttf", weight: "700" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
const lora = localFont({
  src: "../../fonts/Lora/Lora-VariableFont_wght.ttf",
  weight: "400 700",
  variable: "--font-lora",
  display: "swap",
});
export const metadata = {
  robots: { index: indexable, follow: indexable },
  icons: { icon: "data:," },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url: absolute("/"),
  };
  return (
    <html lang="en" className={`${poppins.variable} ${lora.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <noscript>
          <nav className="wrap fallback-nav" aria-label="Site navigation">
            {menu.map((group) => (
              <details key={group.label}>
                <summary>{group.label}</summary>
                <ul>
                  {group.items?.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <Link href={contact}>Let&apos;s Build</Link>
          </nav>
          <style>
            {"header nav, header button { display: none !important; }"}
          </style>
        </noscript>
        <main tabIndex={-1} id="main" className="wrap">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
