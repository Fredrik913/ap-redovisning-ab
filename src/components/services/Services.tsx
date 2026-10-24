import { services } from "../../content/services";

function Services() {
  return (
    <section id="ourServices" className="w-full scroll-mt-[70px] pt-16 pb-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-10 text-center text-4xl font-bold text-gray-800">Våra tjänster</h2>

        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-xs"
            >
              <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
