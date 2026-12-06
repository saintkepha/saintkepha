import { createContext, useContext, useMemo, useSyncExternalStore, type ReactNode } from 'react';

import { kv } from './storage';
import { dayKey, newId, toggleDay, type Habit, type Log, type Reminder } from './habits';
import { resolveLang, strings, type Lang, type LangSetting, type Strings } from './i18n';

/**
 * App state lives in one JSON document in a key-value store (see storage.ts).
 * The shape is deliberately plain so the Apple Watch can receive the same document later.
 */
export type State = {
  version: 1;
  habits: Habit[];
  log: Log;
  lang: LangSetting;
};

const KEY = 'ritim-state';
const empty: State = { version: 1, habits: [], log: {}, lang: 'system' };

function load(): State {
  try {
    const raw = kv.get(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<State>;
    return {
      version: 1,
      habits: Array.isArray(parsed.habits) ? parsed.habits : [],
      log: parsed.log && typeof parsed.log === 'object' ? parsed.log : {},
      lang: parsed.lang === 'tr' || parsed.lang === 'en' ? parsed.lang : 'system',
    };
  } catch {
    return empty;
  }
}

let state: State = load();
const listeners = new Set<() => void>();

function commit(next: State) {
  state = next;
  kv.set(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const actions = {
  addHabit(name: string, detail: string, reminder: Reminder | null): Habit {
    const habit: Habit = { id: newId(), name: name.trim(), detail: detail.trim(), reminder, createdAt: dayKey() };
    commit({ ...state, habits: [...state.habits, habit] });
    return habit;
  },
  updateHabit(id: string, patch: Partial<Omit<Habit, 'id' | 'createdAt'>>) {
    commit({
      ...state,
      habits: state.habits.map((h) =>
        h.id === id
          ? { ...h, ...patch, name: (patch.name ?? h.name).trim(), detail: (patch.detail ?? h.detail).trim() }
          : h,
      ),
    });
  },
  deleteHabit(id: string) {
    const { [id]: _removed, ...log } = state.log;
    commit({ ...state, habits: state.habits.filter((h) => h.id !== id), log });
  },
  toggle(id: string, day: string = dayKey()) {
    commit({ ...state, log: { ...state.log, [id]: toggleDay(state.log[id] ?? [], day) } });
  },
  setLang(lang: LangSetting) {
    commit({ ...state, lang });
  },
  reset() {
    commit({ ...empty, lang: state.lang });
  },
  snapshot(): State {
    return state;
  },
};

export function useAppState(): State {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

type I18n = { lang: Lang; t: Strings };
const I18nContext = createContext<I18n>({ lang: 'tr', t: strings.tr });

export function I18nProvider({ children }: { children: ReactNode }) {
  const { lang: setting } = useAppState();
  const value = useMemo(() => {
    const lang = resolveLang(setting);
    return { lang, t: strings[lang] };
  }, [setting]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
