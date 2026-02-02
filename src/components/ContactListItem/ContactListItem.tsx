import { Contact } from "../../types";
import { Button, Card, Row, Col } from "react-bootstrap";
import { CrossIcon } from "../icons/CrossIcon";

import style from "./ContactListItem.module.scss";

interface Props {
  contact: Contact;
  onEdit: (currentContact: Contact) => void;
  onDelete: (id: string) => void;
}

export const ContactListItem = ({ contact, onEdit, onDelete }: Props) => {
  return (
    <Card className="mb-2">
      <Card.Body>
        <Row className="align-items-start">
          <Col style={{ minWidth: 0 }}>
            <div>
              <small className="text-muted">Тип</small>
              <div className="text-muted fw-bold">{contact.type}</div>
            </div>
            <div className="mb-2">
              <small className="text-muted">Имя</small>
              <div className={`${style.contactTitle} fw-bold`}>
                {contact.value}
              </div>
            </div>

            <div className="mb-2">
              <small className="text-muted">Описание</small>
              <div className={`${style.contactDescr} text-muted`}>
                {contact.description && contact.description.length > 0 ? (
                  contact.description
                ) : (
                  <span className="text-muted">
                    Описание отсутствует
                  </span>
                )}
              </div>
            </div>
          </Col>

          <Col xs="auto" className="d-flex gap-2">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => onEdit(contact)}
            >
              Изменить
            </Button>
            <Button
              className="d-flex align-items-center"
              variant="outline-danger"
              size="sm"
              onClick={() => onDelete(contact.id)}
            >
              <CrossIcon />
            </Button>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
};
