import { useState, type ReactNode } from 'react';
import type { Lang } from '../../i18n/ui';
import { MODELS } from '../../data/models';
import type { Project } from '../../data/projects';
import { ChevronIcon, CubeIcon, ExternalIcon, GamepadIcon, GitHubIcon, LinkedInIcon, MailIcon, PersonIcon } from './icons';
import { LocalClock } from './ContactView';
import { LINKS, makeT, pick, type MeshStats, type Selection, type Shading } from './state';

const LANGUAGES = ['C++', 'C#', 'Java', 'JavaScript', 'TypeScript', 'HLSL', 'GLSL'];
const TOOLS = ['Unity', 'OpenGL', 'Blender', 'Git', 'Visual Studio', '3ds Max'];

function Component({ title, children, defaultOpen = true }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <section className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-1.5 bg-raised/60 px-3 py-1.5 text-left text-[13px] font-semibold text-ink hover:bg-raised"
        >
          <ChevronIcon width={12} height={12} className={`text-dim transition-transform duration-150 ${open ? 'rotate-90' : ''}`} />
          {title}
        </button>
      </h3>
      {open && <div className="space-y-2.5 px-3 py-3">{children}</div>}
    </section>
  );
}

function Field({ label, children, mono = false }: { label: string; children: ReactNode; mono?: boolean }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] items-baseline gap-2 text-[13px]">
      <span className="text-dim">{label}</span>
      <span className={mono ? 'font-mono text-[12.5px] text-ink tabular-nums' : 'text-ink'}>{children}</span>
    </div>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-sm border border-line bg-void px-1.5 py-0.5 text-xs text-ink">
          {item}
        </li>
      ))}
    </ul>
  );
}

function LinkButton({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 rounded px-3 py-2 text-[13px] font-medium transition-colors ${
        primary ? 'bg-(--accent) text-onaccent hover:brightness-110' : 'border border-line bg-raised text-ink hover:bg-line'
      }`}
    >
      {children}
    </a>
  );
}

function ObjectHeader({ icon, name, kind }: { icon: ReactNode; name: string; kind: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line px-3 py-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-(--accent) text-onaccent">{icon}</span>
      <div className="min-w-0">
        <p className="truncate text-[15px] font-semibold text-ink">{name}</p>
        <p className="text-xs text-dim">{kind}</p>
      </div>
    </div>
  );
}

interface InspectorProps {
  lang: Lang;
  selection: Selection;
  project: Project | null;
  modelIndex: number;
  stats: MeshStats | null;
  shading: Shading;
  onSelect: (selection: Selection) => void;
}

export default function Inspector({ lang, selection, project, modelIndex, stats, shading, onSelect }: InspectorProps) {
  const t = makeT(lang);
  const fmt = (n: number) => n.toLocaleString(lang === 'es' ? 'es-ES' : 'en-GB');

  if (selection.kind === 'project' && project) {
    return (
      <div>
        <ObjectHeader icon={<GamepadIcon />} name={pick(project.title, lang)} kind={pick(project.kind, lang)} />
        <Component title={t('project')}>
          <p className="max-w-[60ch] text-[13.5px] leading-relaxed text-ink">{pick(project.summary, lang)}</p>
          {project.context && <Field label={t('context')}>{pick(project.context, lang)}</Field>}
          {project.year && <Field label={t('year')} mono>{project.year}</Field>}
          {project.status && (
            <Field label={t('status')}>
              <span className="text-(--accent)">{pick(project.status, lang)}</span>
            </Field>
          )}
          <div className="space-y-1.5 pt-1">
            <p className="text-[13px] text-dim">{t('stack')}</p>
            <Chips items={project.stack} />
          </div>
        </Component>
        {project.features && (
          <Component title={t('features')}>
            <ul className="space-y-1.5 text-[13px] text-ink">
              {project.features.map((f) => (
                <li key={f.en} className="flex gap-2">
                  <span aria-hidden className="mt-[0.55em] size-1 shrink-0 bg-(--accent)" />
                  {pick(f, lang)}
                </li>
              ))}
            </ul>
          </Component>
        )}
        {project.controls && (
          <Component title={t('controls')} defaultOpen={false}>
            <dl className="space-y-1.5">
              {project.controls.map((c) => (
                <div key={c.keys.en} className="grid grid-cols-[6.5rem_1fr] items-center gap-2 text-[13px]">
                  <dt>
                    <kbd className="rounded-sm border border-line bg-void px-1.5 py-0.5 font-mono text-xs text-ink">{pick(c.keys, lang)}</kbd>
                  </dt>
                  <dd className="text-dim">{pick(c.action, lang)}</dd>
                </div>
              ))}
            </dl>
          </Component>
        )}
        {(project.playUrl || project.repoUrl) && (
          <Component title={t('links')}>
            <div className="grid gap-2">
              {project.playUrl && (
                <LinkButton href={project.playUrl} primary>
                  <ExternalIcon width={14} height={14} /> {t('playOnline')}
                </LinkButton>
              )}
              {project.repoUrl && (
                <LinkButton href={project.repoUrl}>
                  <GitHubIcon width={14} height={14} /> {t('sourceCode')}
                </LinkButton>
              )}
            </div>
          </Component>
        )}
      </div>
    );
  }

  if (selection.kind === 'contact') {
    return (
      <div>
        <ObjectHeader icon={<MailIcon />} name={t('contact')} kind="Diego Palencia Martínez" />
        <Component title={t('contact')}>
          <Field label={t('availability')}>
            <span className="text-(--accent)">{t('lookingForValue')}</span>
          </Field>
          <Field label={t('basedIn')}>{t('exchangeValue')}</Field>
          <Field label={t('timeZone')}>{t('timeZoneValue')}</Field>
          <Field label={t('localTime')} mono>
            <LocalClock lang={lang} />
          </Field>
        </Component>
        <Component title={t('channels')}>
          <div className="grid gap-2">
            <LinkButton href={LINKS.linkedin} primary>
              <LinkedInIcon width={14} height={14} /> LinkedIn
            </LinkButton>
            <LinkButton href={LINKS.github}>
              <GitHubIcon width={14} height={14} /> GitHub
            </LinkButton>
            {LINKS.email && (
              <LinkButton href={`mailto:${LINKS.email}`}>
                <MailIcon width={14} height={14} /> {LINKS.email}
              </LinkButton>
            )}
          </div>
        </Component>
      </div>
    );
  }

  if (selection.kind === 'model') {
    const model = MODELS[modelIndex];
    const current = stats && stats.url.endsWith(model.file) ? stats : null;
    return (
      <div>
        <ObjectHeader icon={<CubeIcon />} name={model.name} kind={t('mesh')} />
        <Component title={t('mesh')}>
          <Field label={t('file')} mono>{model.file.split('/').pop()}</Field>
          <Field label={t('vertices')} mono>{current ? fmt(current.vertices) : '–'}</Field>
          <Field label={t('triangles')} mono>{current ? fmt(current.triangles) : '–'}</Field>
          <Field label={t('shading')}>{shading === 'wire' ? t('wireframe') : t('solid')}</Field>
          <Field label={t('origin')}>{pick(model.origin, lang)}</Field>
        </Component>
      </div>
    );
  }

  return (
    <div>
      <ObjectHeader icon={<PersonIcon />} name="Diego Palencia Martínez" kind={t('profile')} />
      <Component title={t('profile')}>
        <p className="max-w-[60ch] text-[13.5px] leading-relaxed text-ink">{t('about')}</p>
        <Field label={t('studies')}>{t('studiesValue')}</Field>
        <Field label={t('exchange')}>{t('exchangeValue')}</Field>
        <Field label={t('lookingFor')}>
          <span className="text-(--accent)">{t('lookingForValue')}</span>
        </Field>
      </Component>
      <Component title={t('languages')}>
        <Chips items={LANGUAGES} />
      </Component>
      <Component title={t('tools')}>
        <Chips items={TOOLS} />
      </Component>
      <div className="p-3">
        <button
          type="button"
          onClick={() => onSelect({ kind: 'contact' })}
          className="flex w-full items-center justify-center gap-2 rounded bg-(--accent) px-3 py-2 text-[13px] font-medium text-onaccent hover:brightness-110"
        >
          <MailIcon width={14} height={14} /> {t('goToContact')}
        </button>
      </div>
    </div>
  );
}
