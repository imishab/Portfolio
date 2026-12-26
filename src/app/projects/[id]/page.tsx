import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import ProfileCard from "@/components/Home/ProfileCard";
import projects from "@/data/projects.json";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};

  return {
    title: `${project.title} - Mishab`,
    description: project.overview[0],
  };
}

export default async function ProjectDetails({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((item) => item.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[index - 1];
  const next = projects[index + 1];

  const details = [
    { label: "Category", value: project.category },
    { label: "Type", value: project.tags.join(", ") },
    { label: "Status", value: project.comingSoon ? "Coming Soon" : "Live" },
  ];

  return (
    <main className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <ProfileCard />
      </div>

      <article className="rounded-2xl bg-white p-6 shadow dark:bg-black dark:shadow-dark lg:col-span-2 lg:p-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-base text-muted transition hover:text-primary"
        >
          <ArrowLeft size={20} />
          <span>All Projects</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold leading-tight text-dark lg:text-[40px] lg:leading-tight">
            {project.title}
          </h1>
          {!project.comingSoon && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-dark px-6 py-3 text-base font-semibold leading-tight text-white transition hover:bg-primary"
            >
              <span>Visit Website</span>
              <ArrowUpRight size={20} />
            </a>
          )}
        </div>

        <Image
          src={project.image}
          alt={`${project.title} preview`}
          width={3776}
          height={3776}
          sizes="(min-width: 1024px) 60vw, 100vw"
          loading="eager"
          className="mt-8 h-auto w-full rounded-lg"
        />

        <dl className="mt-8 grid gap-6 rounded-lg bg-light p-6 sm:grid-cols-3">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-sm text-muted">{detail.label}</dt>
              <dd className="mt-1 font-medium text-dark">{detail.value}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-10">
          <h2 className="text-2xl font-medium text-dark">Overview</h2>
          {project.overview.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-base text-muted lg:text-lg">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-medium text-dark">Key Features</h2>
          <ul className="mt-6 space-y-6">
            {project.features.map((feature) => (
              <li key={feature.title}>
                <h3 className="text-lg font-medium text-dark">
                  {feature.title}
                </h3>
                <p className="mt-1 text-base text-muted">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <nav
          aria-label="More projects"
          className="mt-10 flex flex-wrap justify-between gap-4 border-t border-light pt-6 text-base font-medium text-dark"
        >
          {previous && (
            <Link
              href={`/projects/${previous.id}`}
              className="inline-flex items-center gap-2 transition hover:text-primary"
            >
              <ArrowLeft size={20} />
              <span>{previous.title}</span>
            </Link>
          )}
          {next && (
            <Link
              href={`/projects/${next.id}`}
              className="ml-auto inline-flex items-center gap-2 transition hover:text-primary"
            >
              <span>{next.title}</span>
              <ArrowRight size={20} />
            </Link>
          )}
        </nav>
      </article>
    </main>
  );
}
