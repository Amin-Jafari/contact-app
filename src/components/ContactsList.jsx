import ContactItem from "./ContactItem";
import styles from "./ContactList.module.css";

function ContactsList({
  contacts,
  deleteHandler,
  editHandler,
  deleteAllHandler,
}) {
  return (
    <div className={styles.container}>
      <h3>Contacts List</h3>

   

      {contacts.length ? (
        <ul className={styles.contacts}>
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              data={contact}
              deleteHandler={deleteHandler}
              editHandler={editHandler}
            />
          ))}
        </ul>
      ) : (
        <p className={styles.message}> No Contacts yet!</p>
      )} 
        {contacts.length > 0 && (
        <button onClick={deleteAllHandler} className={styles.deleteAllButton}>
       Delete all 
        </button>
      )}
    </div>
  );
}

export default ContactsList;
