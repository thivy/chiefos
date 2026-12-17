import { useRef } from "react";
import { createStore, type StateCreator, type StoreApi } from "zustand/vanilla";

// Give each mounted widget its own store, including when several share a page.
export function useScopedStore<T>(initialize: StateCreator<T>) {
  const store = useRef<StoreApi<T> | null>(null);
  if (store.current === null) store.current = createStore(initialize);
  return store.current;
}
