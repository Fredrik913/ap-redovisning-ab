export type TextBlockContent = {
  // Valfri underrubrik
  heading?: string;
  paragraphs: string[];
};

export type ExperienceContent = {
  label: string;
  title: string;
  text: string;
};

export const about: {
  heading: string;
  image: { webp: string; jpg: string; alt: string };
  owner: { name: string; role: string };
  intro: TextBlockContent;
  background: TextBlockContent;
} = {
  heading: "Bakgrund",
  image: {
    webp: "/pictures/profile-portrait.webp",
    jpg: "/pictures/profile-portrait.jpg",
    alt: "Annika Persson",
  },
  // Namnblocket bredvid porträttet
  owner: {
    name: "Annika Persson",
    role: "Grundare, AP Ekonomi & Redovisning",
  },
  intro: {
    heading: "Om byrån",
    paragraphs: [
      "Jag startade min egen redovisningsbyrå i april 2025 för att hjälpa företag att bli mer digitala i sitt ekonomiarbete, med lösningar som anpassas efter varje kund.",
      "Jag erbjuder tjänster inom redovisning, bokslut och digitalisering av ekonomin. Jag arbetar efter Rekos riktlinjer (Svensk standard för redovisnings- och lönetjänster) och är ansluten till SRF konsulter.",
    ],
  },
  background: {
    heading: "Om mig",
    paragraphs: [
      "Jag har arbetat med ekonomi och redovisning i över 40 år. Jag började på 80-talet, när fakturor och lönebesked skrevs på skrivmaskin och allt räknades för hand. Där lärde jag mig grunderna: fakturering, löner och kontoavstämningar.",
      "På Boliden, senare Kemira Kemi, arbetade jag med leverantörsfakturor och arbetarlöner och var med när lönerna började läggas in i databaser. Som redovisningskonsult på ett bemanningsföretag hade jag sedan uppdrag hos många olika kunder och lärde mig de flesta ekonomiprogram och system som finns.",
      "Därefter har jag arbetat i roller från ekonomiassistent till ekonomichef, och på revisionsbyrå med redovisning, bokslut och skattedeklarationer. Hela vägen har jag drivit på för att använda datorer och system, så att tiden läggs på det som behövs i stället för på att räkna för hand.",
    ],
  },
};
