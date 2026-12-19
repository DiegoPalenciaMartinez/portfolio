import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '../../i18n/ui';
import { MODELS } from '../../data/models';
import type { Project } from '../../data/projects';
import { withBase } from '../../lib/base';
import NameTitle from './NameTitle';
import ContactView from './ContactView';
import { ArrowLeftIcon, ArrowRightIcon, ExternalIcon, PlayIcon, StopIcon } from './icons';
import { makeT, pick, useMediaQuery, type MeshStats, type Shading, type ViewTab } from './state';

const Scene3D = lazy(() => import('./Scene3D'));

interface ViewportProps {
  lang: Lang;
  project: Project | null;
  contact: boolean;
  modelIndex: number;
  onModelStep: (step: 1 | -1) => void;
  view: ViewTab;
  onViewChange: (view: ViewTab) => void;
  shading: Shading;
  onShadingChange: (shading: Shading) => void;
  stats: MeshStats | null;
  onStats: (stats: MeshStats) => void;
  accent: string;
}

const GAME_W = 1280;
const GAME_H = 800;

/** Renders the game page at desktop size and scales it to fit, so the whole layout is visible. */
function GameFrame({ project, lang }: { project: Project; lang: Lang }) {
  const t = makeT(lang);
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min(width / GAME_W, height / GAME_H));
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col">
      <div ref={boxRef} className="relative min-h-0 flex-1 overflow-hidden bg-black">
        <iframe
          src={project.playUrl}
          title={`${pick(project.title, lang)}: ${t('gameFrameTitle')}`}
          allow="autoplay; fullscreen; gamepad"
          className="absolute top-1/2 left-1/2 origin-center border-0"
          style={{ width: GAME_W, height: GAME_H, transform: `translate(-50%, -50%) scale(${scale})` }}
          onLoad={(e) => {
            try {
              e.currentTarget.contentWindow?.focus();
            } catch {
              /* cross-origin focus can be refused; the visitor can click instead */
            }
          }}
        />
      </div>
      <p className="border-t border-line bg-panel px-3 py-1.5 text-xs text-dim">
        {project.needsKeyboard ? t('clickToFocus') : '\u00a0'}
        <span className="text-faint lg:hidden"> {project.needsKeyboard ? t('needsKeyboard') : ''}</span>
      </p>
    </div>
  );
}

export default function Viewport(props: ViewportProps) {
  const { lang, project, contact, modelIndex, onModelStep, view, onViewChange, shading, onShadingChange, stats, onStats, accent } = props;
  const t = makeT(lang);
  const reduceMotion = useReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const model = MODELS[modelIndex];
  const modelUrl = withBase(model.file);
  const loaded = stats?.url === modelUrl;
  const canPlay = Boolean(project?.playUrl);
  const playing = view === 'game' && canPlay;

  const handleStats = useCallback((s: MeshStats) => onStats(s), [onStats]);

  const tabClass = (active: boolean) =>
    `h-full px-3 text-[13px] border-r border-line transition-colors ${
      active ? 'bg-void text-ink shadow-[inset_0_2px_0_var(--accent)]' : 'text-dim hover:text-ink'
    } disabled:cursor-not-allowed disabled:text-faint disabled:hover:text-faint`;

  return (
    <section aria-label={t('scene')} className="flex h-full min-h-0 flex-col bg-void">
      {/* Toolbar */}
      <div className="flex h-9 shrink-0 items-stretch border-b border-line bg-panel">
        <div role="tablist" aria-label={t('scene')} className="flex items-stretch">
          <button role="tab" aria-selected={view === 'scene'} className={tabClass(view === 'scene')} onClick={() => onViewChange('scene')}>
            {t('scene')}
          </button>
          <button
            role="tab"
            aria-selected={view === 'game'}
            className={tabClass(view === 'game')}
            disabled={!canPlay}
            onClick={() => onViewChange('game')}
          >
            {t('game')}
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center">
          {project && (
            <button
              type="button"
              disabled={!canPlay}
              title={canPlay ? undefined : t('playUnavailable')}
              onClick={() => onViewChange(playing ? 'scene' : 'game')}
              className={`flex h-7 items-center gap-1.5 rounded px-3 text-[13px] font-medium transition-colors ${
                playing ? 'bg-(--accent) text-onaccent' : 'bg-raised text-ink hover:bg-line'
              } disabled:cursor-not-allowed disabled:bg-transparent disabled:text-faint`}
            >
              {playing ? <StopIcon width={12} height={12} /> : <PlayIcon width={12} height={12} />}
              {playing ? t('stop') : t('play')}
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 pr-2">
          {!project && !contact && (
            <>
              <div role="group" aria-label={t('shading')} className="mr-2 hidden overflow-hidden rounded border border-line sm:flex">
                {(['wire', 'solid'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={shading === mode}
                    onClick={() => onShadingChange(mode)}
                    className={`px-2 py-0.5 text-xs ${shading === mode ? 'bg-raised text-ink' : 'text-dim hover:text-ink'}`}
                  >
                    {mode === 'wire' ? t('wireframe') : t('solid')}
                  </button>
                ))}
              </div>
              <button type="button" aria-label={t('previousModel')} onClick={() => onModelStep(-1)} className="grid size-7 place-items-center rounded text-dim hover:bg-raised hover:text-ink">
                <ArrowLeftIcon />
              </button>
              <span className="min-w-[8.5rem] text-center text-xs text-dim" aria-live="polite">
                {model.name}
              </span>
              <button type="button" aria-label={t('nextModel')} onClick={() => onModelStep(1)} className="grid size-7 place-items-center rounded text-dim hover:bg-raised hover:text-ink">
                <ArrowRightIcon />
              </button>
            </>
          )}
          {project?.playUrl && (
            <a href={project.playUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded px-2 py-1 text-xs text-dim hover:bg-raised hover:text-ink">
              <ExternalIcon width={14} height={14} />
              <span className="hidden sm:inline">{t('openNewTab')}</span>
            </a>
          )}
        </div>
      </div>

      {/* Stage */}
      <div className="viewport-grid relative min-h-0 flex-1 overflow-hidden [container-type:size]">
        {playing && project ? (
          <GameFrame key={project.id} project={project} lang={lang} />
        ) : project ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center p-6 sm:p-10"
            >
              {project.thumbnail ? (
                <button
                  type="button"
                  disabled={!canPlay}
                  onClick={() => onViewChange('game')}
                  className="group relative block overflow-hidden rounded-sm border border-line shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)] disabled:cursor-default"
                >
                  <img
                    src={withBase(project.thumbnail)}
                    alt=""
                    className="block h-auto max-h-[min(34rem,calc(100cqh-4rem))] w-auto max-w-[calc(100cqw-3rem)]"
                  />
                  {canPlay && (
                    <span className="absolute inset-0 grid place-items-center bg-black/0 transition-colors group-hover:bg-black/45 group-focus-visible:bg-black/45">
                      <span className="flex items-center gap-2 rounded bg-(--accent) px-4 py-2 text-sm font-semibold text-onaccent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <PlayIcon width={14} height={14} /> {t('play')}
                      </span>
                    </span>
                  )}
                </button>
              ) : (
                <div className="flex flex-col items-center gap-3 text-center">
                  <span className="text-[clamp(4rem,22cqw,12rem)] leading-none font-[850] [font-stretch:125%] text-(--accent)">
                    {project.tileLabel}
                  </span>
                  <span className="text-sm text-dim">{pick(project.kind, lang)}</span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          <>
            <div className={`absolute inset-0 transition-[left] duration-500 ${contact ? 'sm:left-[35%]' : 'lg:left-[18%]'}`}>
              <Suspense fallback={null}>
                <Scene3D
                  url={modelUrl}
                  accent={accent}
                  shading={shading}
                  interactive={finePointer && !contact}
                  spin={!reduceMotion}
                  onStats={handleStats}
                />
              </Suspense>
            </div>
            {!loaded && (
              <p className="absolute top-3 right-3 font-mono text-xs text-dim" role="status">
                {t('loadingModel')}
              </p>
            )}
            {contact ? (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-void via-void/60 to-transparent sm:bg-linear-to-r sm:from-void sm:via-void/50"
                />
                <ContactView lang={lang} />
              </>
            ) : (
              <>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-void via-void/70 to-transparent"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-8">
                  <NameTitle tagline={t('tagline')} />
                </div>
                {finePointer && (
                  <p className="pointer-events-none absolute top-3 left-3 text-xs text-faint">{t('dragToOrbit')}</p>
                )}
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
