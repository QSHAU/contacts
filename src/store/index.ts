import { configureStore } from "@reduxjs/toolkit";
import contactsReducer from "./contactsSlice";
import type { Contact } from "../types";

const STORAGE_KEY = "contacts";

const loadState = (): { contacts: { contactList: Contact[] } } | undefined => {
  try {
    if (typeof window === "undefined") return undefined;
    const storage = window.localStorage.getItem(STORAGE_KEY);
    if (!storage) return undefined;
    const parsed: Contact[] = JSON.parse(storage);
    return {
      contacts: { contactList: parsed },
    };
  } catch {
    return undefined;
  }
};

const saveState = (state: { contacts?: { contactList: Contact[] } }): void => {
  try {
    if (typeof window === "undefined") return;
    const toSave = state.contacts?.contactList ?? [];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  } catch {
    console.log("Failed to save state");
  }
};

const preloaded = loadState();

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
  },
  preloadedState: preloaded,
});

if (typeof window !== "undefined") {
  store.subscribe(() => {
    saveState(store.getState());
  });
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;