"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Project = {
  id: string;
  title: string;
  image: string;
  description: string;
  tags: string[];
  url: string;
  href: string;
  comingSoon: boolean;
};

// A project appears under a filter when it has at least one of its tags.
const FILTERS = [
  { label: "All", tags: null },
  { label: "Websites", tags: ["Website"] },
  { label: "Apps", tags: ["WebApp", "App", "MobileApp"] },
];

export default function ProjectList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(FILTERS[0]);

  const filterProjects = ({ tags }: (typeof FILTERS)[number]) =>
    tags
      ? projects.filter((project) =>
          project.tags.some((tag) => tags.includes(tag))
        )
      : projects;

  const visibleProjects = filterProjects(active);

  return (
    <>
      {/* "!" is needed because public/assets/css/style.css loads later and
          resets button backgrounds to transparent. */}
      <div
        role="group"
        aria-label="Filter projects"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const isActive = filter.label === active.label;
          return (
            <button
              key={filter.label}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-base font-medium transition ${
                isActive
                  ? "!bg-[#1a1f2c] text-white"
                  : "!bg-[#f0f2f5] text-muted hover:text-primary"
              }`}
            >
              {filter.label}
              <span className="text-sm opacity-60">
                {filterProjects(filter).length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <div key={project.id}>
            <div className="relative">
              <Link
                href={`/projects/${project.id}`}
                className="group block overflow-hidden rounded-lg"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full rounded-lg object-cover transition duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center justify-center gap-2 rounded bg-black px-2 py-1 text-center text-xs leading-none text-white shadow transition hover:bg-primary hover:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <h2 className="text-xl font-medium xl:text-2xl">
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-block text-dark transition hover:text-primary dark:text-light/70 dark:hover:text-primary"
                >
                  {project.title}
                </Link>
              </h2>
              <p className="mt-2 text-gray-600 dark:text-light/80">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap items-center gap-2">
                <li className="text-sm text-muted/50">
                  {project.url}
                  {project.comingSoon && " - Coming Soon"}
                </li>
              </ul>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live preview of ${project.title}`}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-dark px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary"
              >
                <span>Live Preview</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
