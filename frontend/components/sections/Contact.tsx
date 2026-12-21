import { trackProps } from "@/lib/analytics/events";
import { getServerMessages } from "@/lib/i18n/server";

const email = "kaykedev42@email.com";

const contactLinks = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/5575999568767",
    tracking: trackProps("whatsapp_click", {
      contact_context: "professional",
      button_location: "contact_section",
      destination_type: "whatsapp",
    }),
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/wilsonkayke?tab=repositories",
    tracking: trackProps("github_click", {
      contact_context: "professional",
      button_location: "contact_section",
      destination_type: "github",
    }),
  },
] as const;

export default async function Contact() {
  const messages = await getServerMessages();
  const t = messages.portfolio.contact;

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="border-t border-neutral-800 bg-neutral-900 text-white"
    >
      <div className="mx-auto w-full max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <h2
          id="contact-title"
          className="text-4xl font-bold tracking-tight sm:text-5xl"
        >
          {t.title}
        </h2>

        <div className="mt-8 grid gap-8 rounded-2xl border border-neutral-800 bg-neutral-950 p-5 sm:p-7 lg:mt-10 lg:grid-cols-2 lg:gap-12 lg:p-10">
          <div>
            <p className="max-w-md text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
              {t.description}
            </p>

            <p className="mt-3 wrap-break-word text-sm text-neutral-400">
              {email}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`mailto:${email}`}
                {...trackProps("email_click", {
                  contact_context: "professional",
                  button_location: "contact_section",
                  destination_type: "email",
                })}
                className="inline-flex min-h-11 items-center rounded-lg bg-green-400 px-4 text-sm font-semibold text-neutral-950 transition-colors hover:bg-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
              >
                {t.sendEmail}
              </a>

              <a
                href="/Curriculo_Kayke_Wilson.pdf"
                download="Curriculo_Kayke_Wilson.pdf"
                {...trackProps("resume_download_click", {
                  contact_context: "professional",
                  button_location: "contact_section",
                  destination_type: "file",
                })}
                className="inline-flex min-h-11 items-center rounded-lg border border-neutral-700 px-4 text-sm font-semibold transition-colors hover:border-green-400 hover:text-green-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
              >
                {t.downloadResume}
              </a>
            </div>
          </div>

          <ul className="divide-y divide-neutral-800 border-t border-neutral-800 pt-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {contactLinks.map(({ id, label, href, tracking }) => (
              <li key={label} className="py-1">
                <a
                  href={href}
                  {...tracking}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
                >
                  <span>
                    <span className="block text-sm font-semibold">{label}</span>
                    <span className="mt-1 block text-sm text-neutral-400">
                      {t.links[id]}
                    </span>
                  </span>

                  <span aria-hidden="true" className="shrink-0 text-green-400">
                    ↗
                  </span>
                  <span className="sr-only">{messages.common.opensInNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}