export type ContactType = "Телефон" | "Почта" | "Адрес" | "Другое";

export const CONTACT_TYPES: ContactType[] = [
  "Телефон",
  "Почта",
  "Адрес",
  "Другое",
];

export type FilterType = ContactType | "All";

export interface Contact {
  id: string;
  type: ContactType;
  value: string;
  description: string;
}
