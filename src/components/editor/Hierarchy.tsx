import { useState, type ReactNode } from 'react';
import type { Lang } from '../../i18n/ui';
import { MODELS } from '../../data/models';
import { ChevronIcon, CubeIcon, FolderIcon, MailIcon, PersonIcon } from './icons';
import { makeT, type Selection } from './state';

interface HierarchyProps {
  lang: Lang;
  selection: Selection;
  modelIndex: number;
  onSelect: (selection: Selection) => void;
}

function Row({
  icon,
  label,
  detail,
  selected,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  detail?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        aria-current={selected ? 'true' : undefined}
        onClick={onClick}
        className={`flex w-full items-center gap-2 py-[5px] pr-2 pl-[26px] text-left text-[13px] ${
          selected ? 'bg-[color-mix(in_oklab,var(--accent)_24%,transparent)] text-ink' : 'text-ink hover:bg-raised'
        }`}
      >
        <span className={selected ? 'text-(--accent)' : 'text-faint'}>{icon}</span>
        <span className="truncate">{label}</span>
        {detail && <span className="ml-auto shrink-0 text-xs text-faint">{detail}</span>}
      </button>
    </li>
  );
}

/** Scene objects only. Projects and model files live in the project browser, as assets do in an engine. */
export default function Hierarchy({ lang, selection, modelIndex, onSelect }: HierarchyProps) {
  const t = makeT(lang);
  const [open, setOpen] = useState(true);
  return (
    <nav aria-label={t('hierarchy')} className="py-1">
      <ul>
        <li>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex w-full items-center gap-1 py-[5px] pr-2 pl-1 text-left text-[13px] font-medium text-ink hover:bg-raised"
          >
            <ChevronIcon width={12} height={12} className={`text-dim transition-transform duration-150 ${open ? 'rotate-90' : ''}`} />
            <FolderIcon className="text-faint" />
            <span className="ml-1">{t('scene')}</span>
          </button>
          {open && (
            <ul>
              <Row
                icon={<PersonIcon />}
                label="Diego Palencia"
                selected={selection.kind === 'profile'}
                onClick={() => onSelect({ kind: 'profile' })}
              />
              <Row
                icon={<MailIcon />}
                label={t('contact')}
                selected={selection.kind === 'contact'}
                onClick={() => onSelect({ kind: 'contact' })}
              />
              <Row
                icon={<CubeIcon />}
                label={MODELS[modelIndex].name}
                detail={t('activeModel')}
                selected={selection.kind === 'model'}
                onClick={() => onSelect({ kind: 'model', index: modelIndex })}
              />
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
}
