import { ArrowUpRight } from "lucide-react";

type Props = {
  title: string;
  href?: string;
  appStore?: string;
  googlePlay?: string;
  size?: "sm" | "lg";
};

// Apps link to their stores; everything else gets a single "Live Preview".
// Internal projects have no public link, so nothing is shown.
export default function ProjectLinks({
  title,
  href,
  appStore,
  googlePlay,
  size = "sm",
}: Props) {
  const stores = [
    { label: "App Store", href: appStore },
    { label: "Google Play", href: googlePlay },
  ].filter((link) => link.href);
  const links = stores.length > 0 ? stores : [{ label: "Live Preview", href }];

  if (!links[0].href) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label}: ${title}`}
          className={`inline-flex items-center gap-2 rounded-lg bg-dark font-semibold text-white transition hover:bg-primary ${
            size === "lg"
              ? "px-6 py-3 text-base leading-tight"
              : "px-4 py-2 text-sm"
          }`}
        >
          <span>{link.label}</span>
          <ArrowUpRight size={size === "lg" ? 20 : 16} />
        </a>
      ))}
    </div>
  );
}
