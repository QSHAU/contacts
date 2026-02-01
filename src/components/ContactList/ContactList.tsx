import { Contact, ContactType } from "../../types";
import { ContactListItem } from "../ContactListItem/ContactListItem";

interface Props {
  contacts: Contact[];
  onEdit: (currentContact: Contact) => void;
  onDelete: (id: string) => void;
  groupOrder?: ContactType[];
}

export const ContactList = ({
  contacts,
  onEdit,
  onDelete,
  groupOrder,
}: Props) => {
  const groups: Record<string, Contact[]> = {};
  for (const contact of contacts) {
    groups[contact.type] = groups[contact.type] ?? [];
    groups[contact.type].push(contact);
  }

  const types = groupOrder ?? Object.keys(groups);

  return (
    <div>
      {types.map((type) => {
        const list = groups[type];
        if (!list || list.length === 0) return null;
        return (
          <div key={type} className="mb-4">
            <h5>
              {type} ({list.length})
            </h5>
            {list.map((contact) => (
              <ContactListItem
                key={contact.id}
                contact={contact}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
};
