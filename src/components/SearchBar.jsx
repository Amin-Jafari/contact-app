import styles from "./SearchBar.module.css";

function SearchBar({ searchTerm, setSearchTerm, filteredContacts }) {
  return (
    <div className={styles.container}>
      <div className={styles.inputContainer}>
        <input
          type="text"
          placeholder="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <span>🔍</span>
      </div>

      {searchTerm && <button onClick={() => setSearchTerm("")}>delete</button>}
      {searchTerm.trim() && (
        <div className={styles.resultsContainer}>
          {filteredContacts.length > 0 ? (
            <ul className={styles.contactList}>
              {filteredContacts.map((contact) => (
                <li key={contact.id} className={styles.contactItem}>
                  <p>
                    Name: {contact.name} {contact.lastName}
                  </p>

                  <p>
                  Email: {contact.email} | Phone: {contact.phone}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.noResults}>No contacts found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
