import { useEffect, useSyncExternalStore } from 'react';
import { secureStorage } from '@/auth/secureStorage';
import { createStore } from '@/auth/store';

const key = 'flex.search.navigation';
const preference = createStore(false);
let restored: Promise<void> | undefined;
let edited = false;
let writes = Promise.resolve();

export function useSearchShortcut() {
  useEffect(() => {
    restored ??= secureStorage.get(key).then(value => {
      if (!edited) preference.set(value === '1');
    }).catch(() => {});
  }, []);
  return useSyncExternalStore(preference.subscribe, preference.get);
}

export function setSearchShortcut(enabled: boolean) {
  edited = true;
  preference.set(enabled);
  writes = writes.then(async () => {
    await secureStorage.set(key, enabled ? '1' : '0');
  }).catch(() => {});
}

const messagesKey = 'flex.messages.navigation';
const messagesPref = createStore(false);
let messagesRestored: Promise<void> | undefined;
let messagesEdited = false;
let messagesWrites = Promise.resolve();

/** показывать ли вкладку «Чаты» в нижней панели (по умолчанию выключено — 3 вкладки) */
export function useMessagesTab() {
  useEffect(() => {
    messagesRestored ??= secureStorage.get(messagesKey).then(value => {
      if (!messagesEdited) messagesPref.set(value === '1');
    }).catch(() => {});
  }, []);
  return useSyncExternalStore(messagesPref.subscribe, messagesPref.get);
}

export function setMessagesTab(enabled: boolean) {
  messagesEdited = true;
  messagesPref.set(enabled);
  messagesWrites = messagesWrites.then(async () => {
    await secureStorage.set(messagesKey, enabled ? '1' : '0');
  }).catch(() => {});
}
