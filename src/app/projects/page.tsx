import ProfileCard from "@/components/Home/ProfileCard";
import ProjectList from "@/components/Projects/ProjectList";
import projects from "@/data/projects.json";

const paginationButtonClass =
  "inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-light text-center text-dark transition hover:border-primary hover:text-primary focus:outline-none focus:ring-2 disabled:pointer-events-none disabled:opacity-50 dark:border-dark dark:text-muted dark:hover:border-primary dark:hover:text-primary";

export default function Projects() {
  return (
    <main className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
      <div className="hidden lg:block lg:sticky lg:top-24 lg:self-start">
        <ProfileCard />
      </div>
      <div className="rounded-2xl bg-white p-6 shadow dark:bg-black dark:shadow-dark lg:col-span-2 lg:p-10">
        <div>
          <h2 className="text-3xl font-semibold leading-tight text-dark dark:text-light lg:leading-tight">
            My Projects
          </h2>
          <p className="mt-2 text-lg text-muted dark:text-light/70">
            Dive into my portfolio and discover a world of innovative solutions
          </p>
        </div>

        <div className="mt-10 lg:mt-14">
          <ProjectList
            projects={projects.map(
              ({
                id,
                title,
                image,
                imageWidth,
                imageHeight,
                description,
                tags,
                url,
                href,
                comingSoon,
                appStore,
                googlePlay,
              }) => ({
                id,
                title,
                image,
                imageWidth,
                imageHeight,
                description,
                tags,
                url,
                href,
                comingSoon,
                appStore,
                googlePlay,
              })
            )}
          />

          {/* Pagination */}
          {/* <nav className="mt-10 flex items-center justify-center gap-1.5">
            <button type="button" className={paginationButtonClass} aria-label="Previous">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
              </svg>
            </button>
            <button type="button" className={paginationButtonClass} aria-current="page">
              1
            </button>
            <button type="button" className={paginationButtonClass}>2</button>
            <button type="button" className={paginationButtonClass}>3</button>
            <button type="button" className={paginationButtonClass}>100</button>
            <button type="button" className={paginationButtonClass} aria-label="Next">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </nav> */}
        </div>
      </div>
    </main>
  );
}
