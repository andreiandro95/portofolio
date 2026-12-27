import Image from "next/image";

export default function Page() {
  return (
    <main className="page flex">
      <div className="m-auto flex max-w-4xl flex-col items-center xl:flex-row">
        <div className="relative z-10 aspect-[4/5] w-44 shrink-0 overflow-hidden rounded-xl bg-white shadow-xl shadow-blue-900/25 dark:shadow-black/50 sm:w-56 xl:w-64">
          <Image
            src="/andrei-andronachi.jpeg"
            fill
            sizes="(min-width: 1280px) 400px, 350px"
            loading="eager"
            alt="Portrait of Andrei Andronachi"
            className="origin-bottom scale-[1.2] object-cover object-bottom"
          />
        </div>
        <div className="-mt-10 rounded-xl bg-background-card-light p-5 pt-16 dark:bg-background-card-dark sm:p-8 sm:pt-16 xl:-ml-10 xl:mt-0 xl:py-10 xl:pl-20 xl:pr-10">
          <h1 className="page-title mb-5">About me</h1>
          <div className="space-y-4 text-sm leading-relaxed md:text-base md:leading-relaxed">
            <p>
              I&apos;m a full stack web developer with a frontend focus, working
              in <span className="whitespace-nowrap">e-commerce</span> and business applications since 2020. I started with
              Magento 2, then added Magento 1 and WordPress in 2021, building
              custom modules, plugins and API integrations in PHP and MySQL.
            </p>
            <p>
              Since 2024, I&apos;ve worked mainly with Next.js, React and
              TypeScript, from user interface to database, authentication and
              email.
            </p>
            <p>
              At PestControlExpert, I build new features and maintain existing
              business applications: responsive interfaces, forms, data tables,
              calendars and dashboards, along with PDF documents, Google Maps
              and AI features.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
