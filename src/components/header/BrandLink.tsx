import type { MouseEvent } from "react";
import { contact } from "../../content/contact";

type BrandLinkProps = {
  href: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};

// Företagsnamnet längst upp till vänster. Används i headern på startsidan och på integritetssidan
function BrandLink({ href, onClick }: BrandLinkProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="font-serif text-[length:clamp(0.9375rem,4.6vw,1.25rem)] leading-7 font-semibold whitespace-nowrap text-gray-800"
    >
      {contact.company}
    </a>
  );
}

export default BrandLink;
