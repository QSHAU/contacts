import { useState, useMemo } from "react";
import {
  Container,
  Row,
  Col,
  InputGroup,
  Form,
  Button,
  ToggleButtonGroup,
  ToggleButton,
  Spinner,
} from "react-bootstrap";

import dynamic from "next/dynamic";

import { Contact, CONTACT_TYPES, FilterType } from "../types";
import { useAppDispatch, useAppSelector } from "@/storeHooks";
import {
  addContact,
  updateContact,
  deleteContact,
} from "../store/contactsSlice";
import { ModalForm } from "../components/ModalForm/ModalForm";

const ALL: FilterType = "All";

const ContactList = dynamic(
  () =>
    import("../components/ContactList/ContactList").then(
      (mod) => mod.ContactList,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="py-3 d-flex justify-content-center align-items-center">
        <Spinner
          animation="border"
          size="sm"
          role="status"
          aria-hidden="true"
          className="me-2"
        />
        <span>Загрузка списка...</span>
      </div>
    ),
  },
);

export default function Home() {
  const contactList = useAppSelector((s) => s.contacts.contactList);
  const dispatch = useAppDispatch();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Contact | null>(null);
  const [filterType, setFilterType] = useState<FilterType>(ALL);
  const [orderNewestFirst, setOrderNewestFirst] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const openModal = () => {
    setEditing(null);
    setShowForm(true);
  };

  const handleSubmit = (data: Omit<Contact, "id"> & { id?: string }) => {
    if (data.id) {
      dispatch(
        updateContact({
          id: data.id,
          type: data.type,
          value: data.value,
          description: data.description,
        }),
      );
    } else {
      if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
        const id = (
          crypto as Crypto & { randomUUID: () => string }
        ).randomUUID();
        dispatch(
          addContact({
            id,
            type: data.type,
            value: data.value,
            description: data.description,
          }),
        );
      }
    }
  };

  const handleEdit = (c: Contact) => {
    setEditing(c);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Удалить контакт?")) {
      dispatch(deleteContact({ id }));
    }
  };

  const displayed = useMemo(() => {
    let list = contactList.slice();
    if (filterType !== ALL) {
      list = list.filter((contact) => contact.type === filterType);
    }
    const query = searchQuery.trim().toLowerCase();
    if (query.length > 0) {
      list = list.filter((contact) => {
        return (
          contact.value.toLowerCase().includes(query) ||
          (contact.description ?? "").toLowerCase().includes(query)
        );
      });
    }
    if (!orderNewestFirst) {
      list = list.slice().reverse();
    }
    return list;
  }, [contactList, filterType, orderNewestFirst, searchQuery]);

  return (
    <Container className="py-4">
      <Row className="mb-3 align-items-center">
        <h1>Контактная Книжка</h1>
      </Row>
      <Row className="mb-3">
        <Col className="py-1" md={4}>
          <InputGroup>
            <Form.Control
              placeholder="Поиск по имени или описанию"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button
              variant="outline-secondary"
              onClick={() => setSearchQuery("")}
            >
              Очистить
            </Button>
          </InputGroup>
        </Col>
        <Col className="py-1" md={3}>
          <Form.Select
            value={filterType}
            onChange={(e) => {
              const val = e.target.value;
              if (val === ALL || (CONTACT_TYPES as string[]).includes(val)) {
                setFilterType(val as FilterType);
              }
            }}
          >
            <option value={ALL}>Все типы</option>
            {CONTACT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Form.Select>
        </Col>
        <Col className="py-1" md="auto">
          <ToggleButtonGroup
            type="radio"
            name="order"
            defaultValue={orderNewestFirst ? 1 : 0}
            onChange={(val: number) => setOrderNewestFirst(val === 1)}
          >
            <ToggleButton
              id="tbg-radio-1"
              value={1}
              variant="outline-secondary"
            >
              Сначала новые
            </ToggleButton>
            <ToggleButton
              id="tbg-radio-2"
              value={0}
              variant="outline-secondary"
            >
              Сначала старые
            </ToggleButton>
          </ToggleButtonGroup>
        </Col>
        <Col className="py-1" md="auto">
          <Button variant="primary" onClick={openModal}>
            Добавить
          </Button>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <ContactList
            contacts={displayed}
            onEdit={handleEdit}
            onDelete={handleDelete}
            groupOrder={CONTACT_TYPES}
            totalCount={contactList.length}
          />
        </Col>
      </Row>

      <ModalForm
        initial={editing}
        show={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleSubmit}
      />
    </Container>
  );
}
