import { contact } from "../../content/contact";
import { hero } from "../../content/hero";

function Hero() {
  return (
    <div className="relative flex justify-center items-center -mt-[73px] pt-[97px] pb-8 border-b border-black/20 h-[80vh]">
      <picture className="absolute inset-0 w-full h-full">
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
          className="w-full h-full object-cover"
        />
      </picture>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(20,20,20,.40) 0%, rgba(20,20,20,0) 80%), linear-gradient(180deg, rgba(20,20,20,.40) 0%, rgba(20,20,20,.30) 100%)",
        }}
      ></div>
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
          {hero.heading}
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200 text-balance">{hero.subheading}</p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href={`tel:${contact.phone.tel}`}
            className="inline-flex items-center justify-center w-full max-w-64 sm:w-auto px-6 py-3 rounded-lg border-2 border-brand-800 bg-brand-800 text-white font-semibold hover:bg-brand-600 hover:border-brand-600 transition-colors"
          >
            {hero.callLabel} {contact.phone.label}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center justify-center w-full max-w-64 sm:w-auto px-6 py-3 rounded-lg border-2 border-white bg-white text-gray-900 font-semibold hover:bg-gray-300 hover:border-gray-300 transition-colors"
          >
            {hero.emailLabel}
          </a>
        </div>
      </div>
    </div>
  );
}

export default Hero;
