import type { Metadata } from "next";
import Link from "next/link";
import {
  AppWindow,
  ArrowRight,
  Camera,
  Globe,
  Monitor,
  Palette,
  Puzzle,
  Smartphone,
  Video,
  Zap,
} from "lucide-react";
import ProfileCard from "@/components/Home/ProfileCard";

export const metadata: Metadata = {
  title: "Services - Mishab",
  description:
    "Websites, mobile and desktop apps, custom software, browser extensions, UI UX design, automations, photography and videography by Mishab.",
};

const services = [
  {
    title: "Websites",
    icon: Globe,
    description:
      "Fast, responsive websites for businesses, online stores and personal brands.",
  },
  {
    title: "Mobile Apps",
    icon: Smartphone,
    description:
      "iOS and Android apps, from the first idea to the App Store and Google Play.",
  },
  {
    title: "Desktop Apps",
    icon: Monitor,
    description:
      "Desktop apps that give your team one place for its everyday work.",
  },
  {
    title: "Software",
    icon: AppWindow,
    description:
      "Custom business software, such as ERP systems, dashboards and internal tools.",
  },
  {
    title: "Extensions",
    icon: Puzzle,
    description:
      "Browser extensions that add the features you need to the sites you already use.",
  },
  {
    title: "UI UX Design",
    icon: Palette,
    description:
      "Clean, easy-to-use designs for websites and apps, ready for development.",
  },
  {
    title: "Automations",
    icon: Zap,
    description:
      "Automated workflows and AI tools that take repetitive work off your hands.",
  },
  {
    title: "Photography",
    icon: Camera,
    description:
      "Photos of people, products and places for your website, brand or social media.",
  },
  {
    title: "Videography",
    icon: Video,
    description:
      "Video shoots for promotions, events and social media content.",
  },
];

export default function Services() {
  return (
    <main className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
      <div className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
        <ProfileCard />
      </div>
      <div className="rounded-2xl bg-white p-6 shadow dark:bg-black dark:shadow-dark lg:col-span-2 lg:p-10">
        <h1 className="text-3xl font-semibold leading-tight text-dark dark:text-light lg:leading-tight">
          My Services
        </h1>
        <p className="mt-2 text-lg text-muted dark:text-light/70">
          Everything you need to design, build and promote your product
        </p>

        {/* style.css loads later than Tailwind: grid-cols-1 would override md,
            and xl needs "!" to win over style.css's own md:grid-cols-2. */}
        <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:!grid-cols-3">
          {services.map(({ title, icon: Icon, description }) => (
            <li key={title} className="rounded-2xl bg-light p-6 dark:bg-dark-2">
              <div className="grid h-16 w-16 place-content-center rounded-lg bg-white dark:bg-black">
                <Icon size={32} strokeWidth={1.25} className="text-black" />
              </div>
              <h2 className="mt-6 text-xl font-medium text-dark dark:text-light/70">
                {title}
              </h2>
              <p className="mt-2 text-base text-muted dark:text-light/70">
                {description}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-light pt-6">
          <p className="text-xl font-medium text-dark dark:text-light/70">
            Have a project in mind?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-dark px-6 py-3 text-base font-semibold leading-tight text-white transition hover:bg-primary"
          >
            <span>Contact Me</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </main>
  );
}
