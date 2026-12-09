import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { services, servicesIntro } from "../../content/services";
import Section from "../section/Section";
import ServiceIcon from "./ServiceIcon";

function Services() {
  // Gäller bara mobil. På desktop visas alltid alla tjänster
  const [expanded, setExpanded] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const button = buttonRef.current;
    if (!expanded || !button) {
      setExpanded(!expanded);
      return;
    }

    // Fäll ihop utan att sidan hoppar: knappen ska stå kvar på samma plats på skärmen.
    // Korten ovanför försvinner, så sidan flyttas upp lika mycket som knappen annars hade flyttat sig
    const before = button.getBoundingClientRect().top;
    flushSync(() => setExpanded(false));
    const after = button.getBoundingClientRect().top;
    window.scrollBy({ top: after - before, behavior: "instant" });
  };

  return (
    <Section background="gray" id="ourServices" heading="Tjänster" intro={servicesIntro}>
      {/* Dolda kort göms med CSS, så att all text finns kvar i den förrenderade HTML:en */}
      <div id="services-list" className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className={`rounded-xl border border-gray-200 bg-white p-6 shadow-xs ${
              service.featured || expanded ? "" : "hidden md:block"
            }`}
          >
            {/* Mobil: ikonen bredvid rubriken och texten i full bredd under.
                Från md: ikonen i en egen kolumn och rubrik + text bredvid */}
            <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 md:items-start md:gap-x-4">
              <div className="md:row-span-2">
                <ServiceIcon name={service.icon} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
              {/* Lite tätare radavstånd än övrig brödtext, så att korttexterna blir kompaktare */}
              <p className="col-span-2 mt-2 leading-[1.55] text-pretty text-gray-600 md:col-span-1 md:col-start-2">
                {service.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center md:hidden">
        <button
          ref={buttonRef}
          type="button"
          onClick={toggle}
          aria-expanded={expanded}
          aria-controls="services-list"
          className="inline-flex items-center gap-1.5 py-2 font-medium text-gray-700 underline-offset-4 hover:text-gray-900 hover:underline"
        >
          {expanded ? "Visa färre" : "Visa alla"}
          <svg
            aria-hidden="true"
            className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
      </div>
    </Section>
  );
}

export default Services;
