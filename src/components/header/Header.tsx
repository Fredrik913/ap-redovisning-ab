import { useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useClickOutside } from "../../hooks/useClickOutside";
import { scrollToSection, scrollToTop } from "../../utils/scroll";

const menuLinks = [
  { href: "#ourServices", label: "Våra tjänster" },
  { href: "#aboutUs", label: "Om oss" },
  { href: "#references", label: "Referenser" },
  { href: "#contact", label: "Kontakt" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useClickOutside([menuRef, buttonRef], () => setMenuOpen(false));

  // Stänger menyn innan scrollningen startar, så att headern inte krymper mitt i scrollen
  const goHome = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    flushSync(() => setMenuOpen(false));
    scrollToTop();
  };

  const goToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    flushSync(() => setMenuOpen(false));
    scrollToSection(href);
  };

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-gray-300 bg-gray-50">
      <nav className="relative sticky top-0 z-50 border-b border-gray-300 bg-gray-50">
        <div className="flex items-center justify-between px-6 py-4 md:px-10">
          <div className="text-[length:clamp(0.9375rem,4.6vw,1.25rem)] leading-7 whitespace-nowrap text-gray-800">
            <a href="#" onClick={goHome}>
              AP Ekonomi & Redovisning AB
            </a>
          </div>

          {/* Desktop-meny */}
          <div className="hidden gap-8 text-lg whitespace-nowrap lg:flex">
            <a
              href="#"
              onClick={goHome}
              className="text-black decoration-2 underline-offset-8 hover:underline"
            >
              Hem
            </a>
            {menuLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => goToSection(e, link.href)}
                className="text-black decoration-2 underline-offset-8 hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Hamburgermenyn icon (mobil) */}
          <button
            ref={buttonRef}
            onClick={() => setMenuOpen((open) => !open)}
            className="-my-2 -mr-1 grid h-11 w-11 place-items-center lg:hidden"
            aria-label={menuOpen ? "Stäng meny" : "Öppna meny"}
            aria-expanded={menuOpen}
            type="button"
          >
            {/* Träffytan är 44px, den synliga rutan 36px så att den står i proportion till namnet */}
            {/* Tre streck som blir ett kryss när menyn är öppen */}
            <span
              aria-hidden="true"
              className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-md border border-gray-300 bg-white"
            >
              <span
                className={`block h-0.5 w-[18px] rounded bg-gray-800 transition-transform duration-200 ${menuOpen ? "translate-y-[6px] rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-[18px] rounded bg-gray-800 transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-[18px] rounded bg-gray-800 transition-transform duration-200 ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>

        {/* Mobilmeny: ligger ovanpå sidan och fälls ut genom att animera radhöjden från 0 till full höjd */}
        <div
          ref={menuRef}
          inert={!menuOpen}
          className={`absolute inset-x-0 top-full grid transition-[grid-template-rows,opacity] duration-200 ease-out lg:hidden ${menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-b border-gray-200 border-b-gray-300 bg-white px-6 py-2 text-right shadow-md">
              <a href="#" onClick={goHome} className="block py-2.5 text-black hover:underline">
                Hem
              </a>
              {menuLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => goToSection(e, link.href)}
                  className="block py-2.5 text-black hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
