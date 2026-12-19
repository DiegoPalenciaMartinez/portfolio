import type { Lang } from '../../i18n/ui';
import { PROJECTS } from '../../data/projects';
import { withBase } from '../../lib/base';
import { ChevronIcon } from './icons';
import { makeT, pick, type Selection } from './state';

interface ProjectBrowserProps {
  lang: Lang;
  selection: Selection;
  onSelect: (selection: Selection) => void;
}

export default function ProjectBrowser({ lang, selection, onSelect }: ProjectBrowserProps) {
  const t = makeT(lang);
  return (
    <section id="projects" aria-labelledby="projects-heading" className="flex h-full min-h-0 flex-col scroll-mt-10">
      <div className="flex h-8 shrink-0 items-center gap-1 border-b border-line px-3 text-[13px] text-dim">
        <span>{t('assets')}</span>
        <ChevronIcon width={11} height={11} />
        <h2 id="projects-heading" className="font-medium text-ink">
          {t('projects')}
        </h2>
      </div>
      <ul className="panel-scroll grid min-h-0 flex-1 grid-cols-2 content-start gap-3 overflow-y-auto p-3 sm:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(8.5rem,10rem))]">
        {PROJECTS.map((p) => {
          const selected = selection.kind === 'project' && selection.id === p.id;
          return (
            <li key={p.id} style={{ ['--card' as string]: p.accent }}>
              <button
                type="button"
                aria-current={selected ? 'true' : undefined}
                onClick={() => onSelect({ kind: 'project', id: p.id })}
                className={`group w-full rounded-sm p-1.5 text-left transition-colors ${
                  selected ? 'bg-[color-mix(in_oklab,var(--accent)_24%,transparent)]' : 'hover:bg-raised'
                }`}
              >
                <span
                  className={`relative block aspect-[4/3] overflow-hidden rounded-[2px] border bg-void ${
                    selected ? 'border-(--accent)' : 'border-line'
                  }`}
                >
                  {p.thumbnail ? (
                    <img
                      src={withBase(p.thumbnail)}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span className="grid size-full place-items-center text-2xl font-[850] [font-stretch:125%] text-(--card)">
                      {p.tileLabel}
                    </span>
                  )}
                  {p.status && (
                    <span className="absolute top-1 right-1 rounded-sm bg-panel/90 px-1 text-[11px] text-ink">
                      {pick(p.status, lang)}
                    </span>
                  )}
                </span>
                <span className="mt-1.5 block truncate text-[13px] font-medium text-ink">{pick(p.title, lang)}</span>
                <span className="block truncate text-xs text-dim">{pick(p.kind, lang)}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
