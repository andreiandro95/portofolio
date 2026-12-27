import { FaLinkedinIn, FaGithub, FaFile } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdAlternateEmail } from "react-icons/md";
import SendEmailForm from "./components/SendEmailForm";

export const dynamic = "force-dynamic";

const rowClass = "flex items-center gap-3";
const linkClass = `${rowClass} underline-offset-4 hover:text-blue-800 hover:underline dark:hover:text-teal-300`;
const iconClass = "shrink-0 text-blue-800 dark:text-teal-300";

export default function Page() {
  return (
    <main className="page">
      <h1 className="page-title">Contact</h1>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
        <section>
          <h2 className="mb-5 text-lg font-semibold">Send an email</h2>
          <SendEmailForm />
        </section>
        <section>
          <h2 className="mb-5 text-lg font-semibold">Find me</h2>
          <ul className="space-y-5 text-sm md:text-base">
            <li>
              <a
                className={linkClass}
                href="mailto:andrei.andronachi95@gmail.com"
              >
                <MdAlternateEmail className={iconClass} size={24} aria-hidden />
                <span className="min-w-0 break-words">
                  andrei.andronachi95@gmail.com
                </span>
              </a>
            </li>
            <li>
              <a
                className={linkClass}
                href="https://www.linkedin.com/in/andrei-andronachi-575923167/"
                target="_blank"
                rel="noopener"
              >
                <FaLinkedinIn className={iconClass} size={24} aria-hidden />
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className={linkClass}
                href="https://github.com/andreiandro95"
                target="_blank"
                rel="noopener"
              >
                <FaGithub className={iconClass} size={24} aria-hidden />
                GitHub
              </a>
            </li>
            <li className={rowClass}>
              <FaLocationDot className={iconClass} size={24} aria-hidden />
              Bucharest
            </li>
            <li>
              <a
                className="btn btn-outline mt-2"
                href="/AndreiAndronachiCV.pdf"
                download="cv_andrei_andronachi.pdf"
              >
                <FaFile aria-hidden /> Download CV
              </a>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
