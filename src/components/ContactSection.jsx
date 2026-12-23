import { Location, Mail, Phone } from "@builderstack/react";
import SocialContacts from "./SocialContacts.jsx";

const email = "naingkhantwin29122001@gmail.com";
const [emailName, emailDomain] = email.split("@");
const phone = "+95 9 766 653 352";

export default function ContactSection({ t, lang }) {
  const my = lang === "my";

  return (
    <section id="contact" aria-labelledby="contact-heading" tabIndex={-1} className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-20">
      <div className="min-w-0">
        <h2 className="font-serif text-[clamp(3rem,5vw,4.5rem)] leading-none tracking-[-.025em] text-ink" lang="en">
          Naing Khant
        </h2>
        <p className={`mt-5 max-w-[44ch] text-[16px] leading-relaxed text-ink-2 ${my ? "my" : ""}`}>
          {t.aboutMe}
        </p>
        <div className={`mt-6 grid gap-1.5 text-sm text-ink-3 ${my ? "my" : ""}`}>
          <p className="flex items-center gap-2">
            <Location size={17} variant="linear" still className="shrink-0" />
            {t.contactLocation}
          </p>
          <p>{t.contactAvailability}</p>
        </div>
      </div>

      <div className="min-w-0">
        <h3 id="contact-heading" className={`text-xl font-semibold tracking-tight text-ink ${my ? "my" : ""}`}>
          {t.contactMe}
        </h3>
        <ul className="mt-3 divide-y divide-rule">
          <li>
            <a className="group flex min-h-[64px] items-center gap-3 py-3 text-ink transition-colors hover:text-accent" href={`mailto:${email}`}>
              <Mail size={21} variant="linear" className="shrink-0 text-accent" />
              <span className="min-w-0">
                <span className={`block text-xs text-ink-3 ${my ? "my" : ""}`}>{t.contactEmail}</span>
                <span className="block break-words text-sm font-medium group-hover:underline" lang="en">{emailName}<wbr />@{emailDomain}</span>
              </span>
            </a>
          </li>
          <li>
            <a className="group flex min-h-[64px] items-center gap-3 py-3 text-ink transition-colors hover:text-accent" href={`tel:${phone.replaceAll(" ", "")}`}>
              <Phone size={21} variant="linear" className="shrink-0 text-accent" />
              <span className="min-w-0">
                <span className={`block text-xs text-ink-3 ${my ? "my" : ""}`}>{t.contactPhone}</span>
                <span className="block text-sm font-medium group-hover:underline">{phone}</span>
              </span>
            </a>
          </li>
        </ul>
        <SocialContacts t={t} lang={lang} />
      </div>
    </section>
  );
}
