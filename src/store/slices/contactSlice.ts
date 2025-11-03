import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Contact = {
	id: string;
	type: ContactType;
	value: string;
	description?: string;
	name: string;
	createdAt: number;
};

export enum ContactType {
	Phone = "phone",
	Email = "email",
	Telegram = "telegram",
	Other = "other",
}

type Contacts = { contactList: Contact[] };

const initialState: Contacts = {
	contactList: [],
};

const contactSlice = createSlice({
	name: "contacts",
	initialState,
	reducers: {
		addNewContact: (state, action: PayloadAction<Contact>) => {
			state.contactList.push(action.payload);
		},
		removeContact: (state, action: PayloadAction<Contact>) => {
			state.contactList = state.contactList.filter(
				(contact) => contact.id !== action.payload.id
			);
		},
		redactContact: (state, action: PayloadAction<Contact>) => {
			const index = state.contactList.findIndex(
				(contact) => contact.id === action.payload.id
			);
			if (index !== -1) {
				state.contactList[index] = action.payload;
			}
		},
	},
});

export const { addNewContact, redactContact, removeContact } =
	contactSlice.actions;
export default contactSlice.reducer;
