import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Contact } from "../types";

interface ContactsState {
  contactList: Contact[];
}

const initialState: ContactsState = {
  contactList: [],
};

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    addContact: (state, action: PayloadAction<Contact>) => {
      state.contactList.unshift(action.payload);
    },
    updateContact: (state, action: PayloadAction<Contact>) => {
      const idx = state.contactList.findIndex(
        (contact) => contact.id === action.payload.id,
      );
      if (idx !== -1) {
        state.contactList[idx] = action.payload;
      }
    },
    deleteContact: (state, action: PayloadAction<{ id: string }>) => {
      state.contactList = state.contactList.filter(
        (contact) => contact.id !== action.payload.id,
      );
    },
  },
});

export const { addContact, updateContact, deleteContact } =
  contactsSlice.actions;
export default contactsSlice.reducer;