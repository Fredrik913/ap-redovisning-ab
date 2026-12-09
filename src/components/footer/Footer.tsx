import { useEffect, useState } from "react";
import { contact, privacyPolicy } from "../../content/contact";
import CopyButton from "./CopyButton";

function Footer() {
  // Startar med byggåret så att förrenderad HTML och React matchar, byts till aktuellt år efter laddning
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer
      id="contact"
      className="scroll-mt-(--header-height) bg-[#3a3128] px-6 pt-16 pb-8 text-fluid-base text-stone-300"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="text-[length:clamp(1rem,6.2vw_-_0.2rem,1.5rem)] font-semibold text-white">
          {contact.company}
        </h2>

        <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-base font-semibold tracking-wide text-white uppercase">
              {contact.columns.contact}
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${contact.phone.tel}`}
                  className="group inline-flex items-center gap-2 text-white"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-stone-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                    />
                  </svg>
                  <span className="underline-offset-4 group-hover:underline">
                    {contact.phone.label}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex items-center gap-2 text-white"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-stone-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                    />
                  </svg>
                  <span className="min-w-0 [overflow-wrap:anywhere] underline-offset-4 group-hover:underline">
                    {contact.email}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold tracking-wide text-white uppercase">
              {contact.columns.address}
            </h3>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-fluid-sm text-stone-400">Postadress</dt>
                <dd>{contact.postalAddress}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-base font-semibold tracking-wide text-white uppercase">
              {contact.columns.company}
            </h3>
            <dl className="mt-4 space-y-3">
              <div>
                <dt className="text-fluid-sm text-stone-400">Organisationsnummer</dt>
                <dd className="flex items-center gap-1">
                  {contact.orgNumber}
                  <CopyButton text={contact.orgNumber} label="Kopiera organisationsnummer" />
                </dd>
              </div>
              <div>
                <dt className="text-fluid-sm text-stone-400">Bankgiro</dt>
                <dd className="flex items-center gap-1">
                  {contact.bankgiro}
                  <CopyButton text={contact.bankgiro} label="Kopiera bankgiro" />
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-1 border-t border-white/10 pt-6 text-fluid-sm text-stone-400 md:flex-row md:justify-between">
          <p>
            © {year} {contact.company}. {contact.rightsReserved}
          </p>
          <p>{contact.privacy}</p>
        </div>

        <p className="mt-4 text-fluid-sm">
          <a
            href={privacyPolicy.href}
            target="_blank"
            rel="noopener"
            className="text-stone-400 underline-offset-4 hover:text-white hover:underline"
          >
            {privacyPolicy.heading}
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
