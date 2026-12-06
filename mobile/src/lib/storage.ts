import Storage from 'expo-sqlite/kv-store';

/** Synchronous key-value storage. Native: expo-sqlite's key-value store. */
export const kv = {
  get: (key: string): string | null => Storage.getItemSync(key),
  set: (key: string, value: string): void => Storage.setItemSync(key, value),
};
