import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiChartdotjs,
  SiClerk,
  SiCloudinary,
  SiFigma,
  SiGooglemaps,
  SiPostgresql,
  SiPrisma,
  SiRadixui,
  SiReacthookform,
  SiReacttable,
  SiResend,
  SiShadcnui,
  SiXyflow,
  SiZod,
} from "react-icons/si";

interface Skill {
  name: string;
  /** File name in /public/skills, without the extension. */
  logo?: string;
  /** The logo is too dark for the dark theme and needs brightening there. */
  dim?: boolean;
  /** Single-color icon, for skills without a logo file. */
  Icon?: IconType;
}

const groups: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    skills: [
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "next" },
      { name: "TypeScript", logo: "ts" },
      { name: "JavaScript (ES6+)", logo: "js" },
      { name: "HTML5", logo: "html" },
      { name: "CSS3", logo: "css" },
      { name: "Tailwind CSS", logo: "tailwind" },
      { name: "SCSS", logo: "sass" },
      { name: "Bootstrap", logo: "bootstrap" },
      { name: "jQuery", logo: "jquery", dim: true },
    ],
  },
  {
    title: "UI libraries",
    skills: [
      { name: "shadcn/ui", Icon: SiShadcnui },
      { name: "Radix UI", Icon: SiRadixui },
      { name: "TanStack Table", Icon: SiReacttable },
      { name: "React Hook Form", Icon: SiReacthookform },
      { name: "Zod", Icon: SiZod },
      { name: "FullCalendar" },
      { name: "React Flow", Icon: SiXyflow },
      { name: "TipTap" },
      { name: "Chart.js", Icon: SiChartdotjs },
    ],
  },
  {
    title: "Backend and data",
    skills: [
      { name: "PHP", logo: "php" },
      { name: "MySQL", logo: "mysql", dim: true },
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "Prisma ORM", Icon: SiPrisma },
      { name: "REST APIs" },
      { name: "NextAuth" },
      { name: "Clerk", Icon: SiClerk },
      { name: "Cron jobs" },
    ],
  },
  {
    title: "Integrations",
    skills: [
      { name: "OpenAI API" },
      { name: "Google Maps", Icon: SiGooglemaps },
      { name: "Resend", Icon: SiResend },
      { name: "Nodemailer" },
      { name: "React Email" },
      { name: "Cloudinary", Icon: SiCloudinary },
      { name: "pdf-lib" },
      { name: "React PDF" },
    ],
  },
  {
    title: "CMS and e-commerce",
    skills: [
      { name: "Magento 1", logo: "magento" },
      { name: "Magento 2", logo: "magento" },
      { name: "WordPress", logo: "wordpress" },
      { name: "bbPress" },
      { name: "Custom modules and plugins" },
    ],
  },
  {
    title: "Tools and practices",
    skills: [
      { name: "Git", logo: "git" },
      { name: "Figma", Icon: SiFigma },
      { name: "Internationalization (next-intl)" },
      { name: "SEO" },
      { name: "Responsive design" },
    ],
  },
];

export default function Page() {
  return (
    <main className="page">
      <h1 className="page-title">Skills</h1>
      <div className="space-y-8">
        {groups.map(({ title, skills }) => (
          <section
            key={title}
            className="grid gap-3 xl:grid-cols-[11rem_minmax(0,1fr)] xl:gap-6"
          >
            <h2 className="text-lg font-semibold xl:pt-1.5 xl:text-base">
              {title}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {skills.map(({ name, logo, dim, Icon }) => (
                <li
                  key={name}
                  className="flex min-h-10 items-center gap-2 rounded-md bg-background-card-light px-3 py-1.5 text-sm dark:bg-background-card-dark"
                >
                  {logo && (
                    <Image
                      src={`/skills/${logo}.svg`}
                      width={24}
                      height={24}
                      alt=""
                      loading="eager"
                      className={`h-6 w-6 object-contain ${
                        dim ? "dark:brightness-150" : ""
                      }`}
                    />
                  )}
                  {Icon && (
                    <Icon
                      size={18}
                      aria-hidden
                      className="shrink-0 text-blue-800 dark:text-teal-300"
                    />
                  )}
                  {name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
