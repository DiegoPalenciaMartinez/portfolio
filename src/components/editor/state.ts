import { useEffect, useState } from 'react';
import { LANGS, ui, type Lang, type Localized, type UiKey } from '../../i18n/ui';
import { MODELS } from '../../data/models';
import { PROJECTS } from '../../data/projects';

export type Selection =
  | { kind: 'profile' }
  | { kind: 'contact' }
  | { kind: 'model'; index: number }
  | { kind: 'project'; id: string };

export type ViewTab = 'scene' | 'game';
export type Shading = 'wire' | 'solid';

export interface MeshStats {
  url: string;
  vertices: number;
  triangles: number;
}

export const LINKS: { github: string; linkedin: string; email?: string } = {
  github: 'https://github.com/DiegoPalenciaMartinez',
  linkedin: 'https://www.linkedin.com/in/diego-palencia/',
  // email: 'tu@correo.com', // al rellenarlo aparece en la vista de contacto
};

/** Time zone of where Diego is now (Erasmus in Skövde). */
export const HOME_TIME_ZONE = 'Europe/Stockholm';

export function makeT(lang: Lang) {
  return (key: UiKey) => ui[key][lang];
}

export function pick(value: Localized, lang: Lang) {
  return value[lang];
}

export function selectionToHash(sel: Selection): string {
  if (sel.kind === 'project') return sel.id;
  if (sel.kind === 'contact') return 'contact';
  if (sel.kind === 'model') return `model-${MODELS[sel.index].id}`;
  return '';
}

export function hashToSelection(hash: string): Selection | null {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return null;
  if (id === 'contact') return { kind: 'contact' };
  if (PROJECTS.some((p) => p.id === id)) return { kind: 'project', id };
  const modelIndex = MODELS.findIndex((m) => `model-${m.id}` === id);
  if (modelIndex >= 0) return { kind: 'model', index: modelIndex };
  return null;
}

/** Language: Spanish in the static HTML, then the visitor's saved or browser language. */
export function useLang(): [Lang, (lang: Lang) => void] {
  const [lang, setLangState] = useState<Lang>('es');

  useEffect(() => {
    let initial: Lang = 'es';
    try {
      const saved = localStorage.getItem('lang');
      if (saved && LANGS.includes(saved as Lang)) initial = saved as Lang;
      else if (!navigator.language.toLowerCase().startsWith('es')) initial = 'en';
    } catch {
      /* storage can be unavailable; keep Spanish */
    }
    setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem('lang', next);
    } catch {
      /* ignore */
    }
  };

  return [lang, setLang];
}

export function useMediaQuery(query: string, fallback = false) {
  const [matches, setMatches] = useState(fallback);
  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const onChange = () => setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}
