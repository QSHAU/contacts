import { Contact, ContactType } from "../../types";
import { ContactListItem } from "../ContactListItem/ContactListItem";

import { Card } from "react-bootstrap";

interface Props {
  contacts: Contact[];
  onEdit: (currentContact: Contact) => void;
  onDelete: (id: string) => void;
  groupOrder?: ContactType[];
  totalCount?: number;
}

export const ContactList = ({
  contacts,
  onEdit,
  onDelete,
  groupOrder,
  totalCount = 0,
}: Props) => {
  if (!contacts || contacts.length === 0) {
    if (!totalCount || totalCount === 0) {
      return (
        <Card className="mb-3">
          <Card.Body className="text-center">
            <Card.Title>Контактов пока нет</Card.Title>
            <Card.Text>
              Добавьте свой первый контакт! Нажмите кнопку «Добавить» вверху.
            </Card.Text>
          </Card.Body>
        </Card>
      );
    }

    return (
      <Card className="mb-3">
        <Card.Body className="text-center">
          <Card.Title>Контакты не найдены</Card.Title>
          <Card.Text>
            По текущим фильтрам или запросу ничего не найдено.
          </Card.Text>
        </Card.Body>
      </Card>
    );
  }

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
