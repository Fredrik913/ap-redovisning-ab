import { contact } from "../../content/contact";
import { hero } from "../../content/hero";

function Hero() {
  return (
    <div className="relative -mt-[73px] flex h-[80vh] items-center justify-center border-b border-black/20 pt-[97px] pb-8">
      <picture className="absolute inset-0 h-full w-full">
        {/* WebP först, JPG som reserv för äldre webbläsare */}
        <source srcSet={hero.image.mobileWebp} media="(max-width: 640px)" type="image/webp" />
        <source
          srcSet={hero.image.desktopWebp}
          sizes="100vw"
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
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(20,20,20,.40) 0%, rgba(20,20,20,0) 80%), linear-gradient(180deg, rgba(20,20,20,.40) 0%, rgba(20,20,20,.30) 100%)",
        }}
      ></div>
      <div className="relative z-10 max-w-3xl px-6 text-center">
        <h1 className="text-3xl leading-tight font-bold text-balance text-white md:text-4xl lg:text-5xl">
          {hero.heading}
        </h1>
        <p className="mt-4 text-lg text-balance text-gray-200 md:text-xl">{hero.subheading}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={`tel:${contact.phone.tel}`}
            className="inline-flex w-full max-w-64 items-center justify-center rounded-lg border-2 border-brand-800 bg-brand-800 px-6 py-3 font-semibold text-white transition-colors hover:border-brand-600 hover:bg-brand-600 sm:w-auto"
          >
            {hero.callLabel} {contact.phone.label}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex w-full max-w-64 items-center justify-center rounded-lg border-2 border-white bg-white px-6 py-3 font-semibold text-gray-900 transition-colors hover:border-gray-300 hover:bg-gray-300 sm:w-auto"
          >
            {hero.emailLabel}
          </a>
        </div>
      </div>
    </div>
  );
}

export default Hero;
