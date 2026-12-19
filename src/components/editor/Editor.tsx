import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { LANGS, type Lang } from '../../i18n/ui';
import { MODELS } from '../../data/models';
import { PROJECTS } from '../../data/projects';
import Hierarchy from './Hierarchy';
import Inspector from './Inspector';
import ProjectBrowser from './ProjectBrowser';
import Viewport from './Viewport';
import { GitHubIcon, LinkedInIcon } from './icons';
import {
  hashToSelection,
  LINKS,
  makeT,
  pick,
  selectionToHash,
  useLang,
  useMediaQuery,
  type MeshStats,
  type Selection,
  type Shading,
  type ViewTab,
} from './state';

function PanelHeader({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-8 shrink-0 items-center border-b border-line px-3 text-[13px] font-medium text-dim">
      {children}
    </div>
  );
}

export default function Editor() {
  const [lang, setLang] = useLang();
  const t = makeT(lang);
  const [selection, setSelection] = useState<Selection>({ kind: 'profile' });
  const [modelIndex, setModelIndex] = useState(0);
  const [view, setView] = useState<ViewTab>('scene');
  const [shading, setShading] = useState<Shading>('wire');
  const [stats, setStats] = useState<MeshStats | null>(null);
  const isDesktop = useMediaQuery('(min-width: 1024px)', true);
  const viewportRef = useRef<HTMLDivElement>(null);
  const inspectorRef = useRef<HTMLDivElement>(null);

  const project = selection.kind === 'project' ? (PROJECTS.find((p) => p.id === selection.id) ?? null) : null;
  const accent = project ? project.accent : MODELS[modelIndex].accent;

  // Deep links: #space-invaders, #model-bunny…
  useEffect(() => {
    const fromHash = hashToSelection(window.location.hash);
    if (fromHash) applySelection(fromHash, false);
    const onHash = () => {
      const next = hashToSelection(window.location.hash);
      applySelection(next ?? { kind: 'profile' }, false);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent', accent);
  }, [accent]);

  const applySelection = useCallback((next: Selection, writeHash = true) => {
    setSelection(next);
    setView('scene');
    if (next.kind === 'model') setModelIndex(next.index);
    if (writeHash) {
      const hash = selectionToHash(next);
      history.replaceState(null, '', hash ? `#${hash}` : window.location.pathname + window.location.search);
    }
  }, []);

  const select = useCallback(
    (next: Selection) => {
      applySelection(next);
      // On narrow screens the panels are stacked: bring the viewport into view.
      if (!window.matchMedia('(min-width: 1024px)').matches) {
        viewportRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [applySelection],
  );

  const stepModel = (step: 1 | -1) => {
    const next = (modelIndex + step + MODELS.length) % MODELS.length;
    applySelection({ kind: 'model', index: next });
  };

  const showContact = () => {
    applySelection({ kind: 'profile' });
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      document.querySelector<HTMLAnchorElement>('#contact a')?.focus({ preventScroll: true });
    });
  };

  const showProjects = () => {
    if (isDesktop) {
      applySelection({ kind: 'project', id: PROJECTS[0].id });
    } else {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const path =
    selection.kind === 'project' && project
      ? `${t('projects')} / ${pick(project.title, lang)}`
      : selection.kind === 'model'
        ? `${t('scene')} / ${t('models')} / ${MODELS[modelIndex].name}`
        : `${t('scene')} / Diego Palencia`;

  const menuButton = 'rounded px-2 py-1 text-[13px] text-dim hover:bg-raised hover:text-ink';

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#viewport"
        className="sr-only z-50 rounded bg-(--accent) px-3 py-2 text-sm font-medium text-onaccent focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        {t('skipToContent')}
      </a>

      <div
        className="flex min-h-dvh flex-col lg:grid lg:h-dvh lg:min-h-[640px] lg:grid-cols-[13.5rem_minmax(0,1fr)_20rem] lg:grid-rows-[2.5rem_minmax(0,1fr)_13.5rem_1.75rem] lg:overflow-hidden xl:grid-cols-[15rem_minmax(0,1fr)_22rem] lg:[grid-template-areas:'menu_menu_menu''hier_view_insp''assets_assets_insp''status_status_status']"
      >
        {/* Menu bar */}
        <header className="sticky top-0 z-30 flex h-11 shrink-0 items-center gap-1 border-b border-line bg-panel/95 px-2 backdrop-blur lg:static lg:h-auto lg:[grid-area:menu]">
          <span className="mr-2 flex items-center gap-2 pl-1">
            <span aria-hidden className="size-3 rounded-[2px] bg-(--accent) transition-colors duration-300" />
            <span className="text-[13px] font-semibold tracking-tight text-ink">Diego Palencia</span>
          </span>
          <nav aria-label="Menu" className="hidden items-center sm:flex">
            <button type="button" className={menuButton} onClick={() => select({ kind: 'profile' })}>
              {t('menuProfile')}
            </button>
            <button type="button" className={menuButton} onClick={showProjects}>
              {t('menuProjects')}
            </button>
            <button type="button" className={menuButton} onClick={showContact}>
              {t('menuContact')}
            </button>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <div role="group" aria-label={t('langLabel')} className="flex overflow-hidden rounded border border-line">
              {LANGS.map((l: Lang) => (
                <button
                  key={l}
                  type="button"
                  lang={l}
                  aria-pressed={lang === l}
                  onClick={() => setLang(l)}
                  className={`px-2 py-0.5 text-xs uppercase ${lang === l ? 'bg-raised text-ink' : 'text-dim hover:text-ink'}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-8 place-items-center rounded text-dim hover:bg-raised hover:text-ink">
              <GitHubIcon />
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-8 place-items-center rounded text-dim hover:bg-raised hover:text-ink">
              <LinkedInIcon />
            </a>
          </div>
        </header>

        {/* Hierarchy (desktop only; on mobile the project browser does this job) */}
        <aside className="hidden min-h-0 flex-col border-r border-line bg-panel lg:flex lg:[grid-area:hier]">
          <PanelHeader>{t('hierarchy')}</PanelHeader>
          <div className="panel-scroll min-h-0 flex-1 overflow-y-auto">
            <Hierarchy lang={lang} selection={selection} modelIndex={modelIndex} onSelect={select} />
          </div>
        </aside>

        {/* Scene / Game viewport */}
        <main
          id="viewport"
          ref={viewportRef}
          className="h-[min(78svh,44rem)] min-h-[26rem] scroll-mt-11 lg:h-auto lg:min-h-0 lg:[grid-area:view]"
        >
          <Viewport
            lang={lang}
            project={project}
            modelIndex={modelIndex}
            onModelStep={stepModel}
            view={view}
            onViewChange={setView}
            shading={shading}
            onShadingChange={setShading}
            stats={stats}
            onStats={setStats}
            accent={accent}
          />
        </main>

        {/* Project browser */}
        <div className="border-t border-line bg-panel lg:min-h-0 lg:border-r lg:[grid-area:assets]">
          <ProjectBrowser lang={lang} selection={selection} onSelect={select} />
        </div>

        {/* Inspector */}
        <aside
          ref={inspectorRef}
          aria-label={t('inspector')}
          className="flex min-h-0 flex-col border-t border-line bg-panel lg:border-t-0 lg:border-l lg:[grid-area:insp]"
        >
          <PanelHeader>{t('inspector')}</PanelHeader>
          <div className="panel-scroll min-h-0 flex-1 lg:overflow-y-auto">
            <Inspector
              key={selectionToHash(selection) || 'profile'}
              lang={lang}
              selection={selection}
              project={project}
              modelIndex={modelIndex}
              stats={stats}
              shading={shading}
            />
          </div>
        </aside>

        {/* Status bar */}
        <footer className="flex min-h-7 flex-wrap items-center gap-x-4 gap-y-1 border-t border-line bg-panel px-3 py-1 text-xs text-dim lg:[grid-area:status]">
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-(--accent)" />
            {t('ready')}
          </span>
          <span className="hidden truncate text-faint sm:inline">{path}</span>
          <span className="ml-auto">{t('location')}</span>
          <span className="text-ink">{t('available')}</span>
        </footer>
      </div>
    </MotionConfig>
  );
}
