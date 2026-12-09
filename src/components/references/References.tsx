import { references, referencesNote } from "../../content/references";
import Section from "../section/Section";

function References() {
  return (
    // Sista sektionen före footern får 50 % extra luft nedtill
    <Section
      background="gray"
      id="references"
      heading="Referenser"
      className="pb-[calc(var(--section-space)*1.5)]"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {references.map((ref) => (
          <div
            key={ref.company}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs"
          >
            <h3 className="text-lg font-semibold text-gray-800">{ref.company}</h3>
            <p className="text-gray-600">{ref.contact}</p>
            <p className="mt-3 text-gray-600">{ref.services}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-gray-600">{referencesNote}</p>
    </Section>
  );
}

export default References;
