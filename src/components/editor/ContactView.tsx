import { useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '../../i18n/ui';
import { ArrowRightIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons';
import { HOME_TIME_ZONE, LINKS, makeT } from './state';

/** Diego's current local time. Renders a placeholder on the server to avoid a hydration mismatch. */
export function LocalClock({ lang }: { lang: Lang }) {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  if (!now) return <span>--:--</span>;
  return (
    <time dateTime={now.toISOString()}>
      {new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: HOME_TIME_ZONE,
      }).format(now)}
    </time>
  );
}

function ChannelRow({ href, icon, label, handle, extra }: { href: string; icon: ReactNode; label: string; handle: string; extra?: ReactNode }) {
  const external = href.startsWith('http');
  return (
    <li className="flex items-center gap-3 border-b border-line">
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex min-w-0 flex-1 items-center gap-[0.5em] py-[0.4em] text-[clamp(1.5rem,6.5cqw,3.75rem)] leading-tight font-[800] [font-stretch:115%] text-ink transition-colors hover:text-(--accent) focus-visible:text-(--accent)"
      >
        <span className="shrink-0 text-dim transition-colors group-hover:text-(--accent) [&>svg]:size-[0.62em]">{icon}</span>
        <span className="shrink-0">{label}</span>
        <span className="hidden min-w-0 truncate text-[0.36em] font-normal [font-stretch:100%] text-dim sm:block">{handle}</span>
        <ArrowRightIcon
          aria-hidden
          className="ml-auto size-[0.5em] shrink-0 text-faint transition-transform duration-200 group-hover:translate-x-1 group-hover:text-(--accent)"
        />
      </a>
      {extra}
    </li>
  );
}

function CopyButton({ value, lang }: { value: string; lang: Lang }) {
  const t = makeT(lang);
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard can be blocked; the mailto link still works */
        }
      }}
      className="flex shrink-0 items-center gap-1.5 rounded border border-line px-2 py-1 text-xs text-dim hover:bg-raised hover:text-ink"
    >
      <CopyIcon width={13} height={13} />
      <span aria-live="polite">{copied ? t('copied') : t('copy')}</span>
    </button>
  );
}

export default function ContactView({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  return (
    <div className="panel-scroll absolute inset-0 flex flex-col justify-end overflow-y-auto p-5 sm:p-8">
      <h2 className="sr-only">{t('contact')}</h2>
      <p className="max-w-[44ch] text-[clamp(0.95rem,2.2cqw,1.2rem)] leading-snug text-ink">{t('contactIntro')}</p>
      <ul className="mt-5 border-t border-line">
        <ChannelRow href={LINKS.linkedin} icon={<LinkedInIcon />} label="LinkedIn" handle="in/diego-palencia" />
        <ChannelRow href={LINKS.github} icon={<GitHubIcon />} label="GitHub" handle="DiegoPalenciaMartinez" />
        {LINKS.email && (
          <ChannelRow
            href={`mailto:${LINKS.email}`}
            icon={<MailIcon />}
            label="Email"
            handle={LINKS.email}
            extra={<CopyButton value={LINKS.email} lang={lang} />}
          />
        )}
      </ul>
      <p className="mt-4 text-[13px] text-dim">
        {t('localTime')}:{' '}
        <span className="font-mono text-ink tabular-nums">
          <LocalClock lang={lang} />
        </span>{' '}
        · {t('location')}
      </p>
    </div>
  );
}
