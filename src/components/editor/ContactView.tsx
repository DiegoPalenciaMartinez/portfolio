import { motion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';
import type { Lang } from '../../i18n/ui';
import { CopyIcon, ExternalIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons';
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

const actionClass =
  'relative z-10 flex h-8 shrink-0 items-center gap-1.5 rounded border border-line bg-panel px-2.5 text-xs font-medium text-ink transition-colors hover:border-(--accent) hover:text-(--accent)';

function Channel({
  icon,
  label,
  handle,
  href,
  actions,
}: {
  icon: ReactNode;
  label: string;
  handle: string;
  href: string;
  actions: ReactNode;
}) {
  const external = href.startsWith('http');
  return (
    <li className="group relative flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-raised/70">
      <span className="grid size-9 shrink-0 place-items-center rounded bg-raised text-dim transition-colors group-hover:text-(--accent)">
        {icon}
      </span>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="min-w-0 flex-1 after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-(--accent)"
      >
        <span className="block text-[15px] font-semibold text-ink">{label}</span>
        <span className="block truncate text-[13px] text-dim">{handle}</span>
      </a>
      {actions}
    </li>
  );
}

function CopyButton({ value, lang }: { value: string; lang: Lang }) {
  const t = makeT(lang);
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={actionClass}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard can be blocked; the mailto link still works */
        }
      }}
    >
      <CopyIcon width={13} height={13} />
      <span aria-live="polite">{copied ? t('copied') : t('copy')}</span>
    </button>
  );
}

/** Contact as a floating editor window over the scene. */
export default function ContactView({ lang }: { lang: Lang }) {
  const t = makeT(lang);
  return (
    <div className="pointer-events-none absolute inset-0 flex items-end p-3 sm:items-center sm:p-8">
      <motion.section
        aria-labelledby="contact-title"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="panel-scroll pointer-events-auto max-h-full w-full max-w-[30rem] overflow-y-auto rounded-md border border-line bg-panel/90 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.95)] backdrop-blur-md"
      >
        <header className="flex h-10 items-center gap-2 border-b border-line px-4 shadow-[inset_0_2px_0_var(--accent)]">
          <MailIcon className="text-(--accent)" />
          <h2 id="contact-title" className="text-[13px] font-semibold text-ink">
            {t('contact')}
          </h2>
          <span className="ml-auto flex items-center gap-1.5 text-xs text-dim">
            <span aria-hidden className="size-1.5 rounded-full bg-(--accent)" />
            {t('available')}
          </span>
        </header>

        <ul className="divide-y divide-line">
          {LINKS.email && (
            <Channel
              icon={<MailIcon width={18} height={18} />}
              label="Email"
              handle={LINKS.email}
              href={`mailto:${LINKS.email}`}
              actions={<CopyButton value={LINKS.email} lang={lang} />}
            />
          )}
          <Channel
            icon={<LinkedInIcon width={16} height={16} />}
            label="LinkedIn"
            handle="linkedin.com/in/diego-palencia"
            href={LINKS.linkedin}
            actions={<ExternalIcon aria-hidden width={14} height={14} className="shrink-0 text-faint group-hover:text-(--accent)" />}
          />
          <Channel
            icon={<GitHubIcon width={16} height={16} />}
            label="GitHub"
            handle="github.com/DiegoPalenciaMartinez"
            href={LINKS.github}
            actions={<ExternalIcon aria-hidden width={14} height={14} className="shrink-0 text-faint group-hover:text-(--accent)" />}
          />
        </ul>

        <footer className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line bg-void/60 px-4 py-2.5 text-xs text-dim">
          <span>
            {t('localTime')}:{' '}
            <span className="font-mono text-ink tabular-nums">
              <LocalClock lang={lang} />
            </span>
          </span>
          <span>{t('location')}</span>
          <span>{t('timeZoneValue')}</span>
        </footer>
      </motion.section>
    </div>
  );
}
