import type { ReactNode } from "react";
import type { ServiceIconName } from "../components/services/ServiceIcon";

export type Service = {
  title: string;
  icon: ServiceIconName;
  text: ReactNode;
  // Visas alltid. Övriga döljs på mobil bakom "Visa alla tjänster"
  featured?: boolean;
};

// Visas under rubriken i Tjänster
export const servicesIntro = "För allt från småföretagare till större bolag.";

export const services: Service[] = [
  {
    title: "Bokföringshjälp",
    icon: "book",
    text: "Hela eller delar av bokföringen, efter ert behov. Struktur, löpande arbete och korrekt rapportering.",
    featured: true,
  },
  {
    title: "Löner & arbetsgivardeklarationer",
    icon: "banknotes",
    text: "Löner, arbetsgivardeklarationer och semesterberäkningar.",
    featured: true,
  },
  {
    title: "Årsredovisning & deklarationer",
    icon: "document",
    text: "Årsredovisning, bokslut och inkomstdeklaration enligt gällande krav och regelverk.",
    featured: true,
  },
  {
    title: "Stöd & rådgivning",
    icon: "chat",
    text: "Hjälp att komma igång med egen bokföring och stöd när frågor dyker upp.",
  },
  {
    title: "Momsavstämningar",
    icon: "calculator",
    text: "Avstämningar inför momsdeklarationen, så att inlämningen blir korrekt.",
  },
  {
    title: "Projektredovisning",
    icon: "chart",
    text: "Löpande projektredovisning och uppföljning.",
  },
  {
    title: "Ekonomiprogram & rådgivning",
    icon: "computer",
    text: (
      <>
        Rådgivning och stöd i <strong>Spiris</strong>, <strong>Fortnox</strong> och{" "}
        <strong>Visma</strong>, för ett effektivt arbete i ert valda system.
      </>
    ),
  },
  {
    title: "Övriga ekonomitjänster",
    icon: "plus",
    text: "Andra behov inom redovisning eller ekonomi? Hör av er så tittar jag på det.",
  },
];
