import { about } from "../../content/about";
import Section, { SectionHeading } from "../section/Section";
import TextBlock from "./TextBlock";

function About() {
  return (
    <Section background="gray" id="aboutUs">
      {/* En smal, centrerad läskolumn i ett sandfärgat band: rubrik, bild + namn centrerat, sedan Om byrån och Om mig */}
      <div className="mx-auto max-w-2xl space-y-8">
        {/* Sandfärgat band som går ut till sidans kanter, medan innehållet ligger kvar i kolumnen.
            Negativ marginal drar ut bakgrunden, lika stor padding håller innehållet på plats */}
        <div className="mx-[calc(50%-50vw)] bg-[#f5efe6] px-[calc(50vw-50%+1.5rem)] py-14 md:px-[calc(50vw-50%+2.5rem)] md:py-24">
          {/* Sektionsrubriken ligger inne i bandet, med samma avstånd ner till innehållet som i andra sektioner */}
          <SectionHeading>{about.heading}</SectionHeading>

          <div className="mt-(--section-space) space-y-6">
            {/* Bild, namn och roll centrerade som ett visitkort. Texterna under är vänsterställda */}
            <div className="flex flex-col items-center pb-4 text-center">
              <picture>
                <source srcSet={about.image.webp} type="image/webp" />
                <img
                  src={about.image.jpg}
                  alt={about.image.alt}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="h-32 w-32 rounded-full object-cover shadow-md"
                />
              </picture>
              <p className="mt-4 text-xl font-bold text-gray-800">{about.owner.name}</p>
              <p className="mt-0.5 text-[15px] text-gray-600">{about.owner.role}</p>
            </div>

            <TextBlock content={about.intro} />
            <TextBlock content={about.background} />
          </div>
        </div>
      </div>
    </Section>
  );
}

export default About;
