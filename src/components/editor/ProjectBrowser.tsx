import { useId, useState, type ReactNode } from 'react';
import type { Lang, Localized } from '../../i18n/ui';
import { MODELS } from '../../data/models';
import { CATEGORIES, PROJECTS, type Project } from '../../data/projects';
import { withBase } from '../../lib/base';
import { ChevronIcon, CloseIcon, CubeIcon, FolderIcon, SearchIcon } from './icons';
import { makeT, pick, type Selection } from './state';

type FolderId = 'assets' | 'projects' | 'models' | `cat:${string}`;

interface Folder {
  id: FolderId;
  name: Localized;
  parent: FolderId | null;
}

const FOLDERS: Folder[] = [
  { id: 'assets', name: { es: 'Recursos', en: 'Assets' }, parent: null },
  { id: 'projects', name: { es: 'Proyectos', en: 'Projects' }, parent: 'assets' },
  ...CATEGORIES.map((c) => ({ id: `cat:${c.id}` as FolderId, name: c.name, parent: 'projects' as FolderId })),
  { id: 'models', name: { es: 'Modelos 3D', en: '3D models' }, parent: 'assets' },
];

const folderById = (id: FolderId) => FOLDERS.find((f) => f.id === id)!;
const childFolders = (id: FolderId) => FOLDERS.filter((f) => f.parent === id);

function projectsIn(id: FolderId): Project[] {
  if (id === 'projects') return PROJECTS;
  if (id.startsWith('cat:')) return PROJECTS.filter((p) => `cat:${p.category}` === id);
  return [];
}
const modelsIn = (id: FolderId) => (id === 'models' ? MODELS.map((m, index) => ({ m, index })) : []);

function countIn(id: FolderId): number {
  if (id === 'assets') return PROJECTS.length + MODELS.length;
  return projectsIn(id).length + modelsIn(id).length;
}

function pathTo(id: FolderId): Folder[] {
  const path: Folder[] = [];
  let current: Folder | undefined = folderById(id);
  while (current) {
    path.unshift(current);
    current = current.parent ? folderById(current.parent) : undefined;
  }
  return path;
}

interface ProjectBrowserProps {
  lang: Lang;
  selection: Selection;
  onSelect: (selection: Selection) => void;
}

const selectedBg = 'bg-[color-mix(in_oklab,var(--accent)_24%,transparent)]';

function Tile({
  selected,
  onClick,
  label,
  detail,
  badge,
  children,
}: {
  selected?: boolean;
  onClick: () => void;
  label: string;
  detail: string;
  badge?: string;
  children: ReactNode;
}) {
  return (
    <li>
      <button
        type="button"
        aria-current={selected ? 'true' : undefined}
        onClick={onClick}
        className={`group w-full rounded-sm p-1.5 text-left transition-colors ${selected ? selectedBg : 'hover:bg-raised'}`}
      >
        <span
          className={`relative block aspect-[16/11] overflow-hidden rounded-[2px] border bg-void ${
            selected ? 'border-(--accent)' : 'border-line'
          }`}
        >
          {children}
          {badge && <span className="absolute top-1 right-1 rounded-sm bg-panel/90 px-1 text-[11px] text-ink">{badge}</span>}
        </span>
        <span className="mt-1.5 block truncate text-[13px] font-medium text-ink">{label}</span>
        <span className="block truncate text-xs text-dim">{detail}</span>
      </button>
    </li>
  );
}

export default function ProjectBrowser({ lang, selection, onSelect }: ProjectBrowserProps) {
  const t = makeT(lang);
  const searchId = useId();
  const [folder, setFolder] = useState<FolderId>('projects');
  const [query, setQuery] = useState('');
  const [tileRem, setTileRem] = useState(8);
  const q = query.trim().toLowerCase();

  const matches = (text: string) => text.toLowerCase().includes(q);
  const visibleFolders = q ? [] : childFolders(folder);
  const visibleProjects = q
    ? PROJECTS.filter((p) => [p.title.es, p.title.en, p.kind[lang], ...p.stack].some(matches))
    : projectsIn(folder);
  const visibleModels = q
    ? MODELS.map((m, index) => ({ m, index })).filter(({ m }) => matches(m.name) || matches('glb'))
    : modelsIn(folder);
  const empty = visibleFolders.length + visibleProjects.length + visibleModels.length === 0;

  const openFolder = (id: FolderId) => {
    setQuery('');
    setFolder(id);
  };

  const treeRow = (f: Folder, depth: number) => {
    const active = !q && folder === f.id;
    return (
      <li key={f.id}>
        <button
          type="button"
          aria-current={active ? 'true' : undefined}
          onClick={() => openFolder(f.id)}
          style={{ paddingLeft: 8 + depth * 14 }}
          className={`flex w-full items-center gap-1.5 py-[5px] pr-2 text-left text-[13px] ${
            active ? `${selectedBg} text-ink` : 'text-ink hover:bg-raised'
          }`}
        >
          <FolderIcon className={active ? 'text-(--accent)' : 'text-faint'} />
          <span className="truncate">{pick(f.name, lang)}</span>
          <span className="ml-auto text-xs text-faint tabular-nums">{countIn(f.id)}</span>
        </button>
        {childFolders(f.id).length > 0 && <ul>{childFolders(f.id).map((c) => treeRow(c, depth + 1))}</ul>}
      </li>
    );
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="flex h-full min-h-0 flex-col scroll-mt-10">
      {/* Breadcrumb + search */}
      <div className="flex min-h-9 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-3 py-1">
        <h2 id="projects-heading" className="sr-only">
          {t('projects')}
        </h2>
        <nav aria-label={t('folders')} className="flex min-w-0 items-center gap-1 text-[13px]">
          {q ? (
            <span className="text-dim">
              {t('search')}: <span className="text-ink">“{query.trim()}”</span>
            </span>
          ) : (
            pathTo(folder).map((f, i, arr) => (
              <span key={f.id} className="flex items-center gap-1">
                {i > 0 && <ChevronIcon width={11} height={11} className="text-faint" />}
                {i === arr.length - 1 ? (
                  <span aria-current="location" className="font-medium text-ink">
                    {pick(f.name, lang)}
                  </span>
                ) : (
                  <button type="button" onClick={() => openFolder(f.id)} className="rounded px-0.5 text-dim hover:text-ink">
                    {pick(f.name, lang)}
                  </button>
                )}
              </span>
            ))
          )}
        </nav>
        <label className="ml-auto hidden items-center gap-2 text-xs text-dim lg:flex">
          <span className="sr-only">{t('tileSize')}</span>
          <span aria-hidden className="size-2 rounded-[1px] border border-current" />
          <input
            type="range"
            min={6.5}
            max={11}
            step={0.5}
            value={tileRem}
            onChange={(e) => setTileRem(Number(e.target.value))}
            aria-label={t('tileSize')}
            className="h-1 w-20 cursor-pointer accent-(--accent)"
          />
          <span aria-hidden className="size-3 rounded-[2px] border border-current" />
        </label>
        <div className="relative w-full sm:ml-auto sm:w-56 lg:ml-0">
          <label htmlFor={searchId} className="sr-only">
            {t('search')}
          </label>
          <SearchIcon width={14} height={14} className="pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 text-faint" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="h-7 w-full rounded border border-line bg-void pr-7 pl-7 text-[13px] text-ink placeholder:text-faint focus:border-(--accent) focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              aria-label={t('clearSearch')}
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-1 grid size-5 -translate-y-1/2 place-items-center rounded text-dim hover:text-ink"
            >
              <CloseIcon width={12} height={12} />
            </button>
          )}
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Folder tree (desktop) */}
        <ul aria-label={t('folders')} className="panel-scroll hidden w-[13.5rem] shrink-0 overflow-y-auto border-r border-line py-1 lg:block xl:w-[15rem]">
          {treeRow(folderById('assets'), 0)}
        </ul>

        {/* Folder contents */}
        <div className="panel-scroll min-h-0 flex-1 overflow-y-auto" aria-live="polite">
          {empty ? (
            <p className="p-4 text-[13px] text-dim">
              {t('noResults')} “{query.trim()}”.
            </p>
          ) : (
            <ul
              style={{ ['--tile' as string]: `${tileRem}rem` }}
              className="grid grid-cols-2 content-start gap-2 p-3 sm:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] lg:grid-cols-[repeat(auto-fill,var(--tile))]"
            >
              {visibleFolders.map((f) => (
                <Tile
                  key={f.id}
                  onClick={() => openFolder(f.id)}
                  label={pick(f.name, lang)}
                  detail={`${countIn(f.id)} ${t('items')}`}
                >
                  <span className="grid size-full place-items-center">
                    <FolderIcon width={38} height={38} strokeWidth={1} className="text-dim transition-colors group-hover:text-(--accent)" />
                  </span>
                </Tile>
              ))}
              {visibleProjects.map((p) => (
                <Tile
                  key={p.id}
                  selected={selection.kind === 'project' && selection.id === p.id}
                  onClick={() => onSelect({ kind: 'project', id: p.id })}
                  label={pick(p.title, lang)}
                  detail={pick(p.kind, lang)}
                  badge={p.status ? pick(p.status, lang) : undefined}
                >
                  {p.thumbnail ? (
                    <img
                      src={withBase(p.thumbnail)}
                      alt=""
                      loading="lazy"
                      className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span
                      className="grid size-full place-items-center text-2xl font-[850] [font-stretch:125%]"
                      style={{ color: p.accent }}
                    >
                      {p.tileLabel}
                    </span>
                  )}
                </Tile>
              ))}
              {visibleModels.map(({ m, index }) => (
                <Tile
                  key={m.id}
                  selected={selection.kind === 'model' && selection.index === index}
                  onClick={() => onSelect({ kind: 'model', index })}
                  label={m.name}
                  detail={`${t('mesh')} · .glb`}
                >
                  <span className="grid size-full place-items-center" style={{ color: m.accent }}>
                    <CubeIcon width={34} height={34} strokeWidth={1} />
                  </span>
                </Tile>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
