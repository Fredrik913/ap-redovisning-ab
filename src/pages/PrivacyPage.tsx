import { Head } from "vite-react-ssg";
import Footer from "../components/footer/Footer";
import { contact, privacyPolicy } from "../content/contact";

// Egen sida för integritetspolicyn. Öppnas i nytt fönster från länken i footern
function PrivacyPage() {
  return (
    <>
      <Head>
        <title>{`${privacyPolicy.heading} | ${contact.company}`}</title>
        {/* Sidan behöver inte synas i Google */}
        <meta name="robots" content="noindex" />
      </Head>

      <header className="border-b border-gray-300 bg-gray-50">
        <div className="px-6 py-4 md:px-10">
          <a
            href="/"
            className="font-serif text-[length:clamp(0.9375rem,4.6vw,1.25rem)] leading-7 font-semibold text-gray-800"
          >
            {contact.company}
          </a>
        </div>
      </header>

      <main className="bg-neutral-50 px-6 py-(--section-space) md:min-h-[75vh] md:px-10">
        <article className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-semibold text-gray-800 md:text-4xl">
            {privacyPolicy.heading}
          </h1>

          <div className="mt-8 space-y-4 text-gray-800">
            {privacyPolicy.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>
              {privacyPolicy.complaint.text}{" "}
              <a
                href={privacyPolicy.complaint.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4 hover:text-gray-600"
              >
                {privacyPolicy.complaint.linkLabel}
              </a>
              .
            </p>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}

export default PrivacyPage;
