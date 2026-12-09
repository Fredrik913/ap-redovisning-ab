import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  // Centrerad sektionsrubrik. Utelämnas när sektionen ritar sin egen rubrik
  heading?: string;
  // Valfri ingress under rubriken
  intro?: ReactNode;
  // Bakgrundsfärg. "gray" är samma ljusgrå (#fafafa) som tidigare låg på varannan sektion
  background?: "white" | "gray" | "sand";
  // Extra klasser på <section>
  className?: string;
  children: ReactNode;
};

// Gemensam ram för alla sektioner: samma padding, maxbredd, och rubrikstil överallt
const backgrounds = {
  white: "bg-white",
  gray: "bg-neutral-50",
  // Samma varma ton som textdelen i heron
  sand: "bg-[#f5efe6]",
};

function Section({
  id,
  heading,
  intro,
  background = "white",
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`w-full scroll-mt-(--header-height) px-6 py-(--section-space) md:px-10 ${backgrounds[background]} ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl">
        {heading && <SectionHeading>{heading}</SectionHeading>}
        {/* Ingressen hör till rubriken och ligger direkt under den */}
        {intro && <p className="mt-3 text-center text-lg text-balance text-gray-600">{intro}</p>}
        {/* Rubrik → innehåll är alltid --section-space. Finns en ingress räknas den in i avståndet
            (dess marginal 0.75rem + en rad, 1lh), så att alla sektioner får samma avstånd från rubriken */}
        <div
          className={
            intro
              ? "mt-[calc(var(--section-space)-0.75rem-1lh)]"
              : heading
                ? "mt-(--section-space)"
                : ""
          }
        >
          {children}
        </div>
      </div>
    </section>
  );
}

// Sektionsrubriken. Exporteras så att en sektion kan placera rubriken själv (t.ex. inne i ett band).
// Negativ marginal tar bort rubrikens inbyggda luft ovanför versalerna och under baslinjen
// (ca 0.26em i Lora med radavstånd 1.25), så att avstånden ser lika stora ut som de är
export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="-my-[0.26em] text-center text-3xl font-semibold text-gray-800 md:text-4xl">
      {children}
    </h2>
  );
}

export default Section;
