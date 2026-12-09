export const contact = {
  heading: "Kontakt",
  company: "AP Ekonomi & Redovisning AB",
  columns: {
    contact: "Kontakt",
    address: "Adress",
    company: "Företagsuppgifter",
  },
  postalAddress: "Fjärestadsvägen 309, 253 42 Vallåkra",
  orgNumber: "559518-7211",
  bankgiro: "823-3439",
  phone: { tel: "0760344371", label: "0760-34 43 71" },
  email: "annika.persson@ekonomiochredovisning.se",
  rightsReserved: "Alla rättigheter förbehållna.",
  // Stämmer så länge sajten inte har statistik, formulär eller tredjepartstjänster
  privacy: "Webbplatsen använder inga cookies och ingen spårning.",
};

// Integritetspolicyn, visas på sidan /integritetspolicy (informationskravet i GDPR art. 13).
// Uppdatera om sajten får statistik, formulär, inbäddade tjänster eller byter webbhotell
export const privacyPolicy = {
  heading: "Integritetspolicy",
  href: "/integritetspolicy",
  paragraphs: [
    `${contact.company} (org.nr ${contact.orgNumber}) ansvarar för personuppgifter på den här webbplatsen.`,
    "Webbplatsen använder inga cookies och ingen spårning. Vårt webbhotell, one.com, sparar tekniska loggar, till exempel IP-adress, för drift och säkerhet. De sparas bara så länge som behövs för det ändamålet och används inte till något annat.",
    "Om du ringer eller mejlar använder jag dina uppgifter för att svara dig och, om du blir kund, för att utföra uppdraget. Uppgifterna sparas så länge som behövs för det och enligt bokföringslagen.",
    `Du har rätt att få veta vilka uppgifter jag har om dig och att få dem rättade eller raderade. Kontakta mig på ${contact.email}.`,
  ],
  complaint: {
    text: "Har du klagomål på hur dina personuppgifter hanteras kan du vända dig till",
    linkLabel: "Integritetsskyddsmyndigheten (IMY)",
    href: "https://www.imy.se",
  },
};
