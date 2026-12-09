import { hero } from "../../content/hero";
import { scrollToSection } from "../../utils/scroll";

function Hero() {
  return (
    <div className="flex flex-col md:min-h-[32rem] md:flex-row">
      {/* Bild: överst på mobil, vänster halva på desktop */}
      <div className="relative h-[300px] w-full md:h-auto md:w-1/2">
        <picture className="absolute inset-0 h-full w-full">
          {/* WebP först, JPG som reserv för äldre webbläsare */}
          <source srcSet={hero.image.mobileWebp} media="(max-width: 640px)" type="image/webp" />
          <source
            srcSet={hero.image.desktopWebp}
            sizes="(min-width: 768px) 50vw, 100vw"
            media="(min-width: 641px)"
            type="image/webp"
          />
          <source srcSet={hero.image.mobileJpg} media="(max-width: 640px)" type="image/jpeg" />
          <img
            src={hero.image.desktopJpg}
            alt={hero.image.alt}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </picture>
      </div>

      {/* Text: under bilden på mobil, höger halva på desktop */}
      <div className="flex w-full flex-col justify-center bg-[#f5efe6] px-6 py-10 md:w-1/2 md:px-12 md:py-16 lg:px-16">
        <h1 className="text-3xl font-semibold text-balance text-gray-800 md:text-4xl lg:text-5xl">
          {hero.heading}
        </h1>
        <p className="mt-4 text-base text-pretty text-gray-600 lg:text-xl">{hero.subheading}</p>
        {/* Förtroenderad direkt under underrubriken */}
        <p className="mt-2 text-base text-pretty text-gray-600 lg:text-xl">{hero.trust}</p>

        <div className="mt-8">
          <a
            href={hero.contactHref}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection(hero.contactHref);
            }}
            className="inline-flex items-center justify-center rounded-lg border-2 border-gray-900 bg-transparent px-6 py-3 font-semibold text-gray-900 transition-colors duration-200 hover:bg-gray-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900"
          >
            {hero.contactLabel}
          </a>
        </div>
      </div>
    </div>
  );
}

export default Hero;
