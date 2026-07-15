import styles from "./ContactItem.module.css";

function ContactItem({ data, deleteHandler ,editHandler}) {
  return (
    <div>
      <li className={styles.item}>
        <p>
          {data.name} {data.lastName}
        </p>
        <p>
          <span>📧</span>
          {data.email}
        </p>
        <p>
          <span>📞</span>
          {data.phone}
        </p>

        <div className={styles.actions}>
            <button
              onClick={() => editHandler(data)}
              className={styles.editButton}
              title="edit"
            >
              ✏️
            </button>
            <button
              onClick={() => deleteHandler(data.id)}
              className={styles.deleteButton}
              title="delete"
            >
              🗑️
            </button>
          </div>
      </li>
    </div>
  );
}

export default ContactItem;
