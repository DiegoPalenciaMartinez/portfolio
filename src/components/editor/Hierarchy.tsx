import { useState, type ReactNode } from 'react';
import type { Lang } from '../../i18n/ui';
import { MODELS } from '../../data/models';
import { PROJECTS } from '../../data/projects';
import { ChevronIcon, CubeIcon, FolderIcon, GamepadIcon, PersonIcon } from './icons';
import { makeT, pick, type Selection } from './state';

interface HierarchyProps {
  lang: Lang;
  selection: Selection;
  modelIndex: number;
  onSelect: (selection: Selection) => void;
}

function Row({
  depth,
  icon,
  label,
  selected,
  onClick,
  muted = false,
}: {
  depth: number;
  icon: ReactNode;
  label: string;
  selected: boolean;
  onClick: () => void;
  muted?: boolean;
}) {
  return (
    <li>
      <button
        type="button"
        aria-current={selected ? 'true' : undefined}
        onClick={onClick}
        style={{ paddingLeft: 10 + depth * 16 }}
        className={`flex w-full items-center gap-2 py-[5px] pr-2 text-left text-[13px] ${
          selected
            ? 'bg-[color-mix(in_oklab,var(--accent)_24%,transparent)] text-ink'
            : `${muted ? 'text-dim' : 'text-ink'} hover:bg-raised`
        }`}
      >
        <span className={selected ? 'text-(--accent)' : 'text-faint'}>{icon}</span>
        <span className="truncate">{label}</span>
      </button>
    </li>
  );
}

function Folder({ label, depth, children }: { label: string; depth: number; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{ paddingLeft: 4 + depth * 16 }}
        className="flex w-full items-center gap-1 py-[5px] pr-2 text-left text-[13px] font-medium text-ink hover:bg-raised"
      >
        <ChevronIcon width={12} height={12} className={`text-dim transition-transform duration-150 ${open ? 'rotate-90' : ''}`} />
        <FolderIcon className="text-faint" />
        <span className="ml-1">{label}</span>
      </button>
      {open && <ul>{children}</ul>}
    </li>
  );
}

export default function Hierarchy({ lang, selection, modelIndex, onSelect }: HierarchyProps) {
  const t = makeT(lang);
  return (
    <nav aria-label={t('hierarchy')} className="py-1">
      <ul>
        <Folder label={t('scene')} depth={0}>
          <Row
            depth={1}
            icon={<PersonIcon />}
            label="Diego Palencia"
            selected={selection.kind === 'profile'}
            onClick={() => onSelect({ kind: 'profile' })}
          />
          <Folder label={t('models')} depth={1}>
            {MODELS.map((m, i) => (
              <Row
                key={m.id}
                depth={2}
                icon={<CubeIcon />}
                label={m.name}
                muted={i !== modelIndex}
                selected={selection.kind === 'model' && selection.index === i}
                onClick={() => onSelect({ kind: 'model', index: i })}
              />
            ))}
          </Folder>
        </Folder>
        <Folder label={t('projects')} depth={0}>
          {PROJECTS.map((p) => (
            <Row
              key={p.id}
              depth={1}
              icon={<GamepadIcon />}
              label={pick(p.title, lang)}
              selected={selection.kind === 'project' && selection.id === p.id}
              onClick={() => onSelect({ kind: 'project', id: p.id })}
            />
          ))}
        </Folder>
      </ul>
    </nav>
  );
}
