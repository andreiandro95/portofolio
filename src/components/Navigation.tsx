"use client";

import { useThemeContext } from "@/context/ThemeContext";
import Link from "next/link";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaHome, FaReact } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import { GrProjects } from "react-icons/gr";
import { IoMdMail } from "react-icons/io";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Homepage", Icon: FaHome },
  { href: "/about", label: "About me", Icon: IoPerson },
  { href: "/skills", label: "Skills", Icon: FaReact },
  { href: "/projects", label: "Projects", Icon: GrProjects },
  { href: "/contact", label: "Contact", Icon: IoMdMail },
];

const Navigation = () => {
  const { theme, toggleTheme } = useThemeContext();
  const [openMenu, setOpenMenu] = useState(false);
  const pathname = usePathname();

  return (
    <div
      className={`${
        openMenu ? "w-36" : "w-14"
      } flex shrink-0 flex-col gap-6 overflow-hidden border-r border-blue-800/15 bg-white/25 px-2 py-5 transition-[width] duration-300 dark:border-white/10 dark:bg-white/5 md:w-48 md:px-4 md:py-8`}
    >
      <button
        type="button"
        aria-label={openMenu ? "Close menu" : "Open menu"}
        aria-expanded={openMenu}
        className="w-10 rounded-md p-2 text-slate-900 dark:text-teal-300 md:hidden"
        onClick={() => setOpenMenu((prevVal) => !prevVal)}
      >
        <GiHamburgerMenu size={24} />
      </button>

      <nav className="flex flex-col gap-2">
        {links.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpenMenu(false)}
              className={`flex items-center gap-3 whitespace-nowrap rounded-md p-2 text-sm transition-colors ${
                active
                  ? "bg-blue-800 font-semibold text-white dark:bg-teal-300 dark:text-black"
                  : "text-slate-900 hover:bg-blue-800/10 dark:text-teal-300 dark:hover:bg-teal-300/10"
              }`}
            >
              {/* GrProjects draws with its own stroke, so force currentColor */}
              <Icon size={24} className="shrink-0 [&_path]:stroke-current" />
              <span className={`${openMenu ? "" : "hidden"} md:inline`}>
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        role="switch"
        aria-checked={theme === "dark"}
        aria-label="Dark mode"
        onClick={toggleTheme}
        className="relative mt-auto h-6 w-10 shrink-0 rounded-full bg-blue-500 transition-colors dark:bg-neutral-500 md:h-7 md:w-14"
      >
        <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-amber-300 transition-transform dark:translate-x-4 dark:bg-stone-100 md:h-5 md:w-5 md:dark:translate-x-7" />
      </button>
    </div>
  );
};

export default Navigation;
