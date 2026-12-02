import { ContactCard } from '../ContactCard/ContactCard'
import styles from './ContactList.module.css'

export const ContactList = ({
  contacts,
  onEdit,
  onDelete,
  onToggleFavorite,
}) => {

  if (contacts.length === 0) {
    return <p className={styles.empty}>📭 Контактов пока нет</p>
  }

  return (
    <div className={styles.list}>
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}