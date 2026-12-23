import { useState } from "react";
import { Copy, Done } from "@builderstack/react";
import { FaDiscord, FaLinkedinIn, FaTelegram, FaTiktok } from "react-icons/fa6";

const discordUsername = "yapzor993";
const linkedInName = "Naing Khant Win";
const socialContacts = [
  { name: "Discord", Icon: FaDiscord, detail: discordUsername, copy: discordUsername, href: "https://discord.com/channels/@me" },
  { name: "Telegram", Icon: FaTelegram, detail: "@rkydev", href: "https://t.me/rkydev" },
  { name: "LinkedIn", Icon: FaLinkedinIn, detail: linkedInName, search: true, href: `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(linkedInName)}` },
  { name: "TikTok", Icon: FaTiktok, detail: "@rkydev", href: "https://www.tiktok.com/@rkydev" },
];

export default function SocialContacts({ t, lang }) {
  const [copyStatus, setCopyStatus] = useState("idle");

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
            <li key={name} className="flex min-w-0 items-center">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={search ? `${t.contactLinkedInSearch}: ${detail}` : copy ? `${t.contactOpenDiscord}: ${detail}` : undefined}
                className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-md px-1 py-1 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {content}
              </a>
              {copy ? (
                <button type="button" onClick={() => copyUsername(copy)} aria-label={`${t.contactCopyUsername}: ${copy}`} title={t.contactCopyUsername} className="grid min-h-11 w-8 shrink-0 cursor-pointer place-items-center rounded-md text-ink-3 transition-colors hover:text-accent">
                  {copyStatus === "copied" ? <Done size={15} className="text-accent" /> : <Copy size={15} />}
                </button>
              ) : null}
            </li>
          );
        })}
      </ul>
      <p role="status" className={`text-xs text-ink-3 ${lang === "my" ? "my" : ""}`}>
        {copyStatus === "copied" ? t.contactUsernameCopied : copyStatus === "failed" ? t.contactUsernameCopyFailed : ""}
      </p>
    </div>
  );
}
