import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="page flex">
      <div className="m-auto grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h1 className="font-extrabold tracking-tight text-blue-800 dark:text-teal-300">
            <span className="mb-1 block text-lg font-medium tracking-normal">
              Hi, my name is
            </span>
            <span className="block text-3xl leading-tight sm:text-5xl sm:leading-none xl:text-6xl xl:leading-none">
              Andrei Andronachi.
            </span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg">
            I&apos;m a full stack web developer with a frontend focus. I&apos;ve
            been building{" "}
            <span className="whitespace-nowrap">e-commerce</span> and business applications since 2020.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn btn-primary" href="/projects">
              View projects
            </Link>
            <Link className="btn btn-outline" href="/contact">
              Contact
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl shadow-xl shadow-blue-900/25 dark:shadow-black/50">
          {/* Scaled slightly to crop the white corners baked into the file */}
          <Image
            src="/presentation.png"
            alt="React code in an editor"
            width={500}
            height={272}
            loading="eager"
            className="w-full scale-[1.04]"
          />
        </div>
      </div>
    </main>
  );
}
