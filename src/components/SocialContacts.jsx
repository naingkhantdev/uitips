import { useState } from "react";
import { Copy, Done } from "@builderstack/react";
import { FaDiscord, FaLinkedinIn, FaTelegram, FaTiktok } from "react-icons/fa6";

const discordUsername = "yapzor993";
const linkedInName = "Naing Khant Win";
const socialContacts = [
  { name: "Discord", Icon: FaDiscord, detail: discordUsername, copy: discordUsername },
  { name: "Telegram", Icon: FaTelegram, href: null },
  { name: "LinkedIn", Icon: FaLinkedinIn, detail: linkedInName, search: true, href: `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(linkedInName)}` },
  { name: "TikTok", Icon: FaTiktok, href: null },
];

export default function SocialContacts({ t, lang }) {
  const [copyStatus, setCopyStatus] = useState("idle");
  const hasPendingLinks = socialContacts.some(({ href, copy }) => !href && !copy);

  async function copyUsername(username) {
    try {
      await navigator.clipboard.writeText(username);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  return (
    <div className="mt-4 border-t border-rule pt-3">
      <ul className="grid grid-cols-2 gap-x-3" aria-label={t.contactSocial}>
        {socialContacts.map(({ name, Icon, detail, href, copy, search }) => {
          const content = (
            <>
              <Icon size={19} aria-hidden="true" className="shrink-0" />
              <span className="min-w-0 text-start">
                <span className={`block ${search && lang === "my" ? "my" : ""}`} lang={search ? lang : "en"}>{search ? t.contactLinkedInSearchLabel : name}</span>
                {detail && <span className="block break-words text-xs font-normal text-ink-3" lang="en">{detail}</span>}
              </span>
            </>
          );

          return (
            <li key={name}>
              {copy ? (
                <button type="button" onClick={() => copyUsername(copy)} aria-label={`${t.contactCopyUsername}: ${copy}`} className="flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-sm font-medium text-ink transition-colors hover:text-accent">
                  {content}
                  {copyStatus === "copied" ? <Done size={15} className="ml-auto shrink-0 text-accent" /> : <Copy size={15} className="ml-auto shrink-0 text-ink-3" />}
                </button>
              ) : href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={search ? `${t.contactLinkedInSearch}: ${detail}` : undefined} className="flex min-h-11 items-center gap-2.5 rounded-md px-1 py-1 text-sm font-medium text-ink transition-colors hover:text-accent">
                  {content}
                </a>
              ) : (
                <span className="flex min-h-11 items-center gap-2.5 px-1 text-sm font-medium text-ink-3" aria-disabled="true">
                  {content}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <p role="status" className={`text-xs text-ink-3 ${lang === "my" ? "my" : ""}`}>
        {copyStatus === "copied" ? t.contactUsernameCopied : copyStatus === "failed" ? t.contactUsernameCopyFailed : ""}
      </p>
      {hasPendingLinks && (
        <p className={`mt-1 text-xs text-ink-3 ${lang === "my" ? "my" : ""}`}>{t.contactSocialPending}</p>
      )}
    </div>
  );
}
