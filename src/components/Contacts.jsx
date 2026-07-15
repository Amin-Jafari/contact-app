import { useState } from "react";
import { v4 } from "uuid";

import ContactsList from "./ContactsList";
import SearchBar from "./SearchBar";
import styles from "./Contacts.module.css";
import ConfirmModal from "./ConfirmModal";

const input = [
  { type: "text", placeholder: "Name", name: "name" },
  { type: "text", placeholder: "Last Name", name: "lastName" },
  { type: "email", placeholder: "Email address", name: "email" },
  { type: "number", placeholder: "Phone Number", name: "phone" },
];

function Contacts() {
  const [modal, setModal] = useState({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: () => {},
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [contacts, setContacts] = useState([]);
  const [alert, setAlert] = useState("");
  const [contact, setContact] = useState({
    id: "",
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const openModal = (title, message, onConfirm) => {
    setModal({ isOpen: true, title, message, onConfirm });
  };

  const closeModal = () => {
    setModal((prev) => ({ ...prev, isOpen: false }));
  };

  const filteredContacts = contacts.filter((contact) => {
    if (!searchTerm.trim()) return true;

    const searchLower = searchTerm.toLowerCase();
    return (
      contact.name.toLowerCase().includes(searchLower) ||
      contact.lastName.toLowerCase().includes(searchLower) ||
      contact.email.toLowerCase().includes(searchLower)
    );
  });

  const changeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setContact((contact) => ({ ...contact, [name]: value }));
  };

  const addHandler = () => {
    openModal("Add new contact", "Are you sure?", () => {
      if (
        !contact.name ||
        !contact.lastName ||
        !contact.email ||
        !contact.phone
      ) {
        setAlert("Complete all fields!");
        return;
      } else {
        setAlert("");
        const newContacts = { ...contact, id: v4() };
        setContacts((contacts) => [...contacts, newContacts]);
        setContact({
          name: "",
          lastName: "",
          email: "",
          phone: "",
        });
        closeModal();
      }
    });
  };

  const updateHandler = () => {
    openModal("Update contact", "Are you sure", () => {
      if (
        !contact.name.trim() ||
        !contact.lastName.trim() ||
        !contact.email.trim() ||
        !contact.phone.trim()
      ) {
        setAlert("Complete all fields!");
        return;
      }
      setAlert("");

      setContacts((prev) =>
        prev.map((c) =>
          c.id === editingId ? { ...contact, id: editingId } : c,
        ),
      );
      setIsEditing(false);
      setEditingId(null);
      setContact({
        name: "",
        lastName: "",
        email: "",
        phone: "",
      });
      closeModal();
    });
  };

  const editHandler = (contactToEdit) => {
    setContact({ ...contactToEdit });
    setIsEditing(true);
    setEditingId(contactToEdit.id);
    setAlert("");
  };
  const cancelEdit = () => {
    setIsEditing(false);
    setEditingId(null);
    setContact({
      name: "",
      lastName: "",
      email: "",
      phone: "",
    });
    setAlert("");
  };

  const deleteHandler = (id) => {
    openModal("Delete contact", "Are you sure?", () => {
      const newContacts = contacts.filter((contact) => contact.id !== id);
      setContacts(newContacts);
      closeModal();
    });
  };

  const deleteAllHandler = () => {
    openModal("Delete all contacts", "Are you sure?", () => {
      setContacts([]);
      closeModal();
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        {input.map((input, index) => (
          <input
            key={index}
            type={input.type}
            placeholder={input.placeholder}
            name={input.name}
            value={contact[input.name]}
            onChange={changeHandler}
          />
        ))}
        {input.name && <span>{input.name}</span>}
      </div>
      <div className={styles.buttonGroup}>
        <button
          onClick={isEditing ? updateHandler : addHandler}
          className={styles.addButton}
        >
          {isEditing ? " Update Contact" : "Add Contact"}
        </button>
        {isEditing && (
          <button onClick={cancelEdit} className={styles.cancelButton}>
            Cancel
          </button>
        )}
      </div>

      <div className={styles.alert}> {alert && <p>{alert}</p>}</div>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filteredContacts={filteredContacts}
      />

      <ContactsList
        contacts={contacts}
        deleteHandler={deleteHandler}
        editHandler={editHandler}
        deleteAllHandler={deleteAllHandler}
      />

      <ConfirmModal
        isOpen={modal.isOpen}
        title={modal.title}
        message={modal.message}
        onConfirm={modal.onConfirm}
        onCancel={closeModal}
      />
    </div>
  );
}

export default Contacts;
