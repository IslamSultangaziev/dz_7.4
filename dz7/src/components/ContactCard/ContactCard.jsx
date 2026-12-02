import styles from './ContactCard.module.css'

export const ContactCard = ({
  contact,
  onEdit,
  onDelete,
  onToggleFavorite,
}) => {

  const initial = contact.name.charAt(0).toUpperCase()

  return (
    <div className={styles.card}>
      <div className={styles.avatar}>{initial}</div>

      <div className={styles.info}>
        <p className={styles.name}>{contact.name}</p>
        <p className={styles.detail}>📞 {contact.phone}</p>
        <p className={styles.detail}>✉️ {contact.email}</p>
      </div>

      <div className={styles.actions}>
        {/* ⭐ Кнопка-звёздочка: закрашена, если favorite === true */}
        <button
          className={`${styles.iconBtn} ${contact.favorite ? styles.favorite : ''}`}
          onClick={() => onToggleFavorite(contact)}
          title={contact.favorite ? 'Убрать из избранного' : 'В избранное'}
        >
          {contact.favorite ? '⭐' : '☆'}
        </button>

        <button
          className={styles.editBtn}
          onClick={() => onEdit(contact)}
        >
          ✏️ Изменить
        </button>

        <button
          className={`${styles.iconBtn} ${styles.delete}`}
          onClick={() => onDelete(contact.id)}
          title="Удалить"
        >
          🗑
        </button>
      </div>
    </div>
  )
}