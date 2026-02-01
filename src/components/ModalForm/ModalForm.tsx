import { useEffect, useState, useRef } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { Contact, ContactType, CONTACT_TYPES } from "../../types";

type FormData = {
  type: ContactType | "";
  value: string;
  description?: string;
};

interface Props {
  initial?: Contact | null;
  show: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<Contact, "id"> & { id?: string }) => void;
}

export const ModalForm = ({
  initial = null,
  show,
  onClose,
  onSubmit,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      type: initial?.type ?? "",
      value: initial?.value ?? "",
      description: initial?.description ?? "",
    },
  });

  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (show) {
      reset({
        type: initial?.type ?? "",
        value: initial?.value ?? "",
        description: initial?.description ?? "",
      });
      setMessage(null);
      setSubmitting(false);
    }

    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [initial, show, reset]);

  const onValid = (data: FormData) => {
    setSubmitting(true);

    const payload = {
      id: initial?.id,
      type: data.type as ContactType,
      value: data.value.trim(),
      description: data.description?.trim() ?? "",
    };
    onSubmit(payload);
    setMessage(initial ? "Контакт обновлён" : "Контакт добавлен");

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      onClose();
    }, 1500);
  };

  const handleClose = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    onClose();
  };

  const handleExited = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setMessage(null);
    setSubmitting(false);
    reset({
      type: initial?.type ?? "",
      value: initial?.value ?? "",
      description: initial?.description ?? "",
    });
  };

  return (
    <Modal show={show} onHide={handleClose} onExited={handleExited}>
      <Modal.Header closeButton>
        <Modal.Title>
          {initial ? "Редактировать контакт" : "Добавить контакт"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {message ? (
          <Alert variant="success" className="m-0">
            {message}
          </Alert>
        ) : (
          <Form onSubmit={handleSubmit(onValid)}>
            <Form.Group className="mb-3" controlId="value">
              <Form.Label>Имя контакта</Form.Label>
              <Form.Control
                type="text"
                placeholder="Введите имя"
                maxLength={100}
                {...register("value", {
                  required: "Контакт обязателен",
                  minLength: { value: 2, message: "Минимум 2 символа" },
                  maxLength: { value: 100, message: "Максимум 100 символов" },
                })}
              />
              {errors.value && (
                <Form.Text className="text-danger">
                  Контакт обязателен (мин 2 символа)
                </Form.Text>
              )}
            </Form.Group>

            <Form.Group className="mb-3" controlId="type">
              <Form.Label>Тип связи</Form.Label>
              <Form.Select {...register("type", { required: true })}>
                <option value="">Выберите тип</option>
                {CONTACT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Form.Select>
              {errors.type && (
                <Form.Text className="text-danger">Тип обязателен</Form.Text>
              )}
            </Form.Group>

            <Form.Group className="mb-3" controlId="description">
              <Form.Label>Описание</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                maxLength={255}
                {...register("description", {
                  maxLength: { value: 255, message: "Максимум 255 символов" },
                })}
              />
              {errors.description ? (
                <Form.Text className="text-danger">
                  {errors.description.message}
                </Form.Text>
              ) : (
                <Form.Text className="text-muted">
                  Дополнительная информация (макс 255)
                </Form.Text>
              )}
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button variant="secondary" onClick={onClose} className="me-2">
                Отмена
              </Button>
              <Button type="submit" variant="primary" disabled={submitting}>
                {initial ? "Сохранить" : "Создать"}
              </Button>
            </div>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
};
