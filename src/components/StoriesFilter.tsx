"use client";
import { useState } from "react";
import { clientProjects, rangaFarmsCaseStudy } from "@/content/navigation";
import { Action, Rows } from "@/components/Structure";
import s from "./Structure.module.css";

const categories = [
  "All",
  "Company",
  "Engineering",
  "Innovation",
  "Customer Stories",
] as const;

type Category = (typeof categories)[number];

const categoryDescriptions: Record<Category, string> = {
  All: "All published notes, engineering updates and customer stories from Vallyron Technologies.",
  Company:
    "Updates on Vallyron Technologies, how we work and company milestones.",
  Engineering:
    "Technical notes from building software, AI, hardware and embedded systems.",
  Innovation:
    "Explorations into applied engineering concepts and problem-solving approaches.",
  "Customer Stories":
    "Accounts of real client problems and the systems built to address them.",
};

const stories: readonly {
  title: string;
  summary: string;
  categories: readonly Exclude<Category, "All">[];
  label: string;
  href: string;
}[] = [
  {
    title: "How our work began at Ranga Farms",
    summary:
      "A conversation about stock and billing at Ranga Farms became our first chance to build something useful. We learned the work, then built the system.",
    categories: ["Customer Stories", "Company"],
    label: "Read the Case Study",
    href: rangaFarmsCaseStudy,
  },
];

export function StoriesFilter() {
  const [selected, setSelected] = useState<Category>("All");
  const visible =
    selected === "All"
      ? stories
      : stories.filter((item) => item.categories.includes(selected));

  return (
    <>
      <div className="actions" role="group" aria-label="Story categories">
        {categories
          .filter(
            (category) =>
              category === "All" ||
              stories.some((story) => story.categories.includes(category)),
          )
          .map((category) => (
            <button
              key={category}
              type="button"
              className={selected === category ? s.solid : s.outline}
              aria-pressed={selected === category}
              onClick={() => setSelected(category)}
            >
              {category}
            </button>
          ))}
      </div>
      <p role="status">{categoryDescriptions[selected]}</p>
      {visible.length ? (
        <Rows
          items={visible.map(({ title, summary, label, href }) => [
            title,
            summary,
            label,
            href,
          ])}
        />
      ) : (
        <p>No stories are published in this category yet.</p>
      )}
      <Action variant="text" href={clientProjects}>
        Explore Client Projects
      </Action>
    </>
  );
}
