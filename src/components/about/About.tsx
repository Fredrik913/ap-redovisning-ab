import { about } from "../../content/about";
import Experience from "./Experience";
import TextBlock from "./TextBlock";

function About() {
  return (
    <section id="aboutUs" className="w-full scroll-mt-[60px] pt-16 pb-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-10 text-center text-3xl font-bold text-gray-800">{about.heading}</h2>

        <div className="grid items-start gap-12 md:grid-cols-2">
          {/* Bilden */}
          <div className="flex justify-center">
            <picture>
              <source srcSet={about.image.webp} type="image/webp" />
              <img
                src={about.image.jpg}
                alt={about.image.alt}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-64 w-64 rounded-full border border-brand-600/30 object-cover shadow-lg"
              />
            </picture>
          </div>

          {/* Textblock */}
          <div className="space-y-6">
            <TextBlock content={about.intro} />
            <Experience content={about.experience} />
            <TextBlock content={about.background} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
