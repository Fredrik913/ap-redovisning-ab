import type { ExperienceContent } from "../../content/about";

function Experience({ content }: { content: ExperienceContent }) {
  return (
    <div className="border-l-4 border-brand-600 pl-4">
      <p className="text-sm tracking-wide text-gray-500 uppercase">{content.label}</p>
      <p className="mt-1 font-semibold text-gray-800">{content.title}</p>
      <p className="mt-1 text-sm text-gray-600">{content.text}</p>
    </div>
  );
}

export default Experience;
