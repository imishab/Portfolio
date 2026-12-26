import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import projects from "@/data/projects.json";
import recentProjectIds from "@/data/Home/recentprojects.json";

// recentprojects.json lists project ids from projects.json, in display order.
const recentProjects = recentProjectIds.flatMap(
  (id) => projects.find((project) => project.id === id) ?? []
);

export default function Projects() {
  return (
    <div className="flex flex-col rounded-2xl bg-white p-6 shadow transition-shadow hover:shadow-lg dark:bg-black dark:shadow-dark">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-2xl font-semibold dark:text-light">
          Recent Projects
        </h3>
        <Link
          href="/projects"
          className="inline-flex items-center justify-center gap-2 border-b text-center text-base text-primary transition hover:border-b-primary dark:border-b-muted dark:hover:border-b-primary"
        >
          <span>All Projects</span>
          <ArrowRight size={20} />
        </Link>
      </div>
      {/* The list is absolute so it never adds height: on desktop the card
          ends level with My Expert Area, on mobile it stays at 340px. */}
      <div className="relative mt-6 h-[340px] lg:h-auto lg:flex-1">
        <div className="absolute inset-0 space-y-6 overflow-y-auto rounded-lg [scrollbar-width:thin]">
          {recentProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group block rounded-lg bg-light p-4 dark:bg-dark-2 md:p-6"
            >
              <div className="relative aspect-6/4 overflow-hidden rounded-lg">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 90vw"
                  className="object-cover object-top transition duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-black px-2 py-1 text-xs font-medium text-white shadow"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h4 className="mt-4 text-lg font-medium text-dark transition group-hover:text-primary dark:text-light/70">
                {project.title}
              </h4>
            </Link>
          ))}
          <Link
            href="/projects"
            className="flex items-center justify-center gap-2 rounded-lg bg-dark px-6 py-4 text-base font-semibold leading-tight text-white transition hover:bg-primary"
          >
            <span>View All Projects</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
