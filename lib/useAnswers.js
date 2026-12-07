'use client';
// The user's answers, kept in localStorage so a refresh or a second page does
// not lose them. Nothing is sent to a server.
import { useCallback, useMemo, useSyncExternalStore } from 'react';

const KEY = 'mos-translator-answers';
const EVENT = 'mos-translator-change';

export const EMPTY = {
  mos: null, rank: 'E-3 / E-4', duties: [], teamSize: 4, equipment: 'mid', safe: false,
};

function subscribe(callback) {
  window.addEventListener('storage', callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(EVENT, callback);
  };
}

function read() {
  try {
    return window.localStorage.getItem(KEY) ?? '';
  } catch {
    return ''; // storage can be blocked, for example in private browsing
  }
}

function parse(raw) {
  try {
    const saved = JSON.parse(raw);
    return { ...EMPTY, ...saved, duties: Array.isArray(saved.duties) ? saved.duties : [] };
  } catch {
    return EMPTY;
  }
}

export function useAnswers() {
  const raw = useSyncExternalStore(subscribe, read, () => '');
  const answers = useMemo(() => (raw ? parse(raw) : EMPTY), [raw]);

  const update = useCallback((changes) => {
    const current = read() ? parse(read()) : EMPTY;
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ ...current, ...changes }));
    } catch {
      return;
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return [answers, update];
}
