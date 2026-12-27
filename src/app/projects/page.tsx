import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";

interface Project {
  name: string;
  image: string;
  live: string;
  github?: string;
  description?: string;
  technologies?: string[];
}

const projects: Project[] = [
  {
    name: "AutoCostSum",
    image: "/projects/autocostsum.png",
    live: "https://autocostsum.com/",
    description:
      "A car expense tracker with spending statistics, multiple currencies, and CSV and PDF export. It sends email reminders for insurance and inspection renewals, and its interface is available in six languages.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "Tailwind CSS",
      "TanStack Table",
      "Chart.js",
      "React Email",
      "Resend",
    ],
  },
  {
    name: "Matei Dumitriu",
    image: "/projects/mateidumitriu.png",
    live: "https://www.mateidumitriu.com/",
    description:
      "The portfolio website of a contemporary artist, with artworks uploaded directly by the artist. Visitors browse them by series.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "NextAuth",
      "Cloudinary",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  // Older practice projects, hidden for now. Uncomment to show them again.
  // {
  //   name: "Netflix homepage clone",
  //   image: "/projects/netflix-homepage-clone.png",
  //   live: "https://andreiandro95.github.io/my-movies/",
  //   github: "https://github.com/andreiandro95/my-movies/tree/master",
  // },
  // {
  //   name: "Restaurant project",
  //   image: "/projects/restaurant-project.png",
  //   live: "https://andreiandro95.github.io/react-restaurant/",
  //   github: "https://github.com/andreiandro95/react-restaurant/tree/master",
  // },
  // {
  //   name: "Store project",
  //   image: "/projects/store-project.png",
  //   live: "https://andreiandro95.github.io/sweet-store/",
  //   github: "https://github.com/andreiandro95/sweet-store",
  // },
  // {
  //   name: "Rock paper scissors game",
  //   image: "/projects/rock-paper-scisor.png",
  //   live: "https://andreiandro95.github.io/rock-paper-scisor/",
  //   github: "https://github.com/andreiandro95/rock-paper-scisor",
  // },
  // {
  //   name: "To do list",
  //   image: "/projects/to-do-list.png",
  //   live: "https://andreiandro95.github.io/to-do-list/",
  //   github: "https://github.com/andreiandro95/to-do-list",
  // },
  // {
  //   name: "Budget calculator",
  //   image: "/projects/budget-calculator.png",
  //   live: "https://andreiandro95.github.io/budget-calculator/",
  //   github: "https://github.com/andreiandro95/budget-calculator",
  // },
  // {
  //   name: "Conference project",
  //   image: "/projects/conference-project.jpg",
  //   live: "https://andreiandro95.github.io/conference/index.html",
  //   github: "https://github.com/andreiandro95/conference",
  // },
];

const linkClass =
  "inline-flex items-center gap-1.5 font-medium text-blue-800 underline-offset-4 hover:underline dark:text-teal-300";

export default function Page() {
  return (
    <main className="page">
      <h1 className="page-title">Projects</h1>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {projects.map(({ name, image, live, github, description, technologies }) => (
          <article
            key={name}
            className="overflow-hidden rounded-xl bg-background-card-light dark:bg-background-card-dark"
          >
            <div className="relative aspect-[2/1]">
              <Image
                src={image}
                alt={`${name} homepage`}
                fill
                sizes="(min-width: 1024px) 480px, 90vw"
                loading="eager"
                className="object-cover object-left-top"
              />
            </div>
            <div className="p-5 lg:p-6">
              <h2 className="text-xl font-bold">{name}</h2>
              {description && (
                <p className="mt-2 text-sm leading-relaxed">
                  {description}
                </p>
              )}
              {technologies && (
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-neutral-300">
                  <span className="font-semibold">Built with:</span>{" "}
                  {technologies.join(", ")}
                </p>
              )}
              <div className="mt-4 flex gap-5">
                <a
                  href={live}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Visit ${name}`}
                  className={linkClass}
                >
                  Visit site <FiExternalLink aria-hidden />
                </a>
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${name} code on GitHub`}
                    className={linkClass}
                  >
                    GitHub <FiExternalLink aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
