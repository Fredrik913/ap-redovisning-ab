import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { scrollToSection, scrollToTop } from "../../utils/scroll";

const menuLinks = [
  { href: "#ourServices", label: "Tjänster" },
  { href: "#aboutUs", label: "Bakgrund" },
  { href: "#references", label: "Referenser" },
  { href: "#contact", label: "Kontakt" },
];

const allLinks = [{ href: "#", label: "Hem" }, ...menuLinks];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const go = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    flushSync(() => setMenuOpen(false));
    if (href === "#") scrollToTop();
    else scrollToSection(href);
  };

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-gray-300 bg-gray-50">
      <nav aria-label="Huvudmeny" className="flex items-center justify-between px-6 py-4 md:px-10">
        <div className="font-serif text-[length:clamp(0.9375rem,4.6vw,1.25rem)] leading-7 font-semibold whitespace-nowrap text-gray-800">
          <a href="#" onClick={(e) => go(e, "#")}>
            AP Ekonomi & Redovisning AB
          </a>
        </div>

        {/* Desktop-meny */}
        <div className="hidden gap-8 text-lg leading-7 whitespace-nowrap lg:flex">
          {allLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => go(e, link.href)}
              className="text-black decoration-2 underline-offset-8 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobilmeny*/}
        <div className="drawer drawer-end w-auto lg:hidden">
          <input
            id="mobile-menu"
            type="checkbox"
            className="drawer-toggle"
            checked={menuOpen}
            onChange={(e) => setMenuOpen(e.target.checked)}
            aria-label="Meny"
          />
          <div className="drawer-content">
            <label
              htmlFor="mobile-menu"
              aria-label="Öppna meny"
              className="-my-2 -mr-1 grid h-11 w-11 cursor-pointer place-items-center"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-md border border-gray-300 bg-white"
              >
                <span className="block h-0.5 w-[18px] rounded bg-gray-800" />
                <span className="block h-0.5 w-[18px] rounded bg-gray-800" />
                <span className="block h-0.5 w-[18px] rounded bg-gray-800" />
              </span>
            </label>
          </div>

          <div className="drawer-side z-50">
            <label htmlFor="mobile-menu" aria-label="Stäng meny" className="drawer-overlay" />
            <div className="flex min-h-full w-72 max-w-[85vw] flex-col bg-white px-6 py-4 shadow-xl">
              <label
                htmlFor="mobile-menu"
                aria-label="Stäng meny"
                className="-mr-1 grid h-11 w-11 cursor-pointer place-items-center self-end rounded-md text-gray-800 hover:bg-gray-100"
              >
                <svg
                  aria-hidden="true"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </label>

              <ul className="mt-6 flex flex-col gap-1 text-lg">
                {allLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => go(e, link.href)}
                      className="block rounded-md px-3 py-2.5 text-gray-800 hover:bg-gray-100"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
