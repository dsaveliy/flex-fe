import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { useSession } from '@/auth';
import { secureStorage } from '@/auth/secureStorage';
import { createStore } from '@/auth/store';

type Hint = 'cards' | 'crypto' | 'search';
type Progress = { seen: boolean; cards?: boolean; crypto?: boolean; search?: boolean };
const records = createStore<Partial<Record<string, Progress>>>({});
const loading = new Map<string, Promise<void>>();
const storageKey = (id: string) => 'flex.tutorial.v1.' + id;
export const showsTutorialAutomatically = Platform.OS === 'ios';

export function useTutorialProgress() {
  const { status, claims } = useSession();
  const id = status === 'signedIn' ? claims?.sub : undefined;
  const snapshot = useSyncExternalStore(records.subscribe, records.get);
  useEffect(() => {
    if (!id || loading.has(id)) return;
    loading.set(id, secureStorage.get(storageKey(id)).then(raw => {
      const value: Progress | null = raw ? JSON.parse(raw) : null;
      records.set(prev => ({ ...prev, [id]: value ?? { seen: false } }));
    }).catch(() => {
      records.set(prev => ({ ...prev, [id]: { seen: false } }));
    }));
  }, [id]);
  return { id, progress: id ? snapshot[id] : undefined };
}

const pendingWrites = new Map<string, Promise<void>>();

export function updateTutorial(id: string, patch: Partial<Progress>) {
  const value = { seen: false, ...records.get()[id], ...patch };
  records.set(prev => ({ ...prev, [id]: value }));
  const write = (pendingWrites.get(id) ?? Promise.resolve())
    .then(() => secureStorage.set(storageKey(id), JSON.stringify(value)))
    .catch(() => {});
  pendingWrites.set(id, write);
  return write;
}

export function useTutorialHint(hint: Hint) {
  const { id, progress } = useTutorialProgress();
  const dismiss = useCallback(() => {
    if (id && !records.get()[id]?.[hint]) void updateTutorial(id, { [hint]: true });
  }, [id, hint]);
  return { visible: !!progress?.seen && !progress[hint], dismiss };
}
