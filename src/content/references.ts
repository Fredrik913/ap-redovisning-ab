export type Reference = {
  company: string;
  contact: string;
  // Vad byrån hjälper kunden med, t.ex. "Löpande bokföring, löner och bokslut"
  services: string;
};

// TODO: byt platshållarna mot vad byrån faktiskt gör för varje kund
const servicesPlaceholder = "[Platshållare: vad jag hjälper företaget med]";

// Visas under referenskorten
export const referencesNote = "Telefonnummer till referenserna lämnas ut på förfrågan.";

export const references: Reference[] = [
  {
    company: "Rosenblad Bygg AB",
    contact: "Robin Rosenblad",
    services: servicesPlaceholder,
  },
  {
    company: "JH Tjänst",
    contact: "Jon Huhle",
    services: servicesPlaceholder,
  },
  {
    company: "Lindenergi AB",
    contact: "Björn Lindskog",
    services: servicesPlaceholder,
  },
  {
    company: "Van der Graaf Scandinavia Aktiebolag",
    contact: "Dan Larsson",
    services: servicesPlaceholder,
  },
];
