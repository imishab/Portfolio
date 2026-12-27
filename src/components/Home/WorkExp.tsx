import Image from "next/image";
import workExperience from "@/data/Home/experience.json";

export default function WorkExp() {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow transition-shadow hover:shadow-lg dark:border-dark-2 dark:bg-black dark:shadow-dark dark:hover:shadow-dark/80">
      <h3 className="sticky top-0 z-10  bg-white px-6 py-4 text-xl font-semibold text-dark dark:border-dark-2 dark:bg-black dark:text-light md:text-2xl">
        Work Experience
      </h3>
      <div
        tabIndex={0}
        role="region"
        aria-label="Work Experience"
        className="relative max-h-[350px] overflow-y-auto"
      >
        <div className="flex flex-col gap-5 py-5">
          {workExperience.map((item) => (
            <div
              key={item.company}
              className="flex min-h-[52px] shrink-0 items-center gap-6 px-6"
            >
              {/* Date column - fixed width for alignment */}
              <div className="w-24 shrink-0 text-sm font-medium tabular-nums text-muted dark:text-light/70">
                <span className="leading-tight">
                  {item.period}
                </span>
              </div>

              {/* Divider */}
              <div className="h-10 w-px shrink-0 bg-gray-200 dark:bg-dark-2" />

              {/* Company info */}
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl  dark:bg-dark-2">
                  <Image
                    src={item.logo}
                    alt={item.company}
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h6 className="truncate text-base font-semibold text-dark dark:text-light/90">
                    {item.company}
                  </h6>
                  <p className="text-sm text-muted dark:text-light/60">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
