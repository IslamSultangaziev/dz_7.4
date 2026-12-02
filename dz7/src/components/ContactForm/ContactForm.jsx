import { useState, useEffect } from 'react'
import styles from './ContactForm.module.css'

export const ContactForm = ({ onSubmit, editingContact, onCancel }) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  
  useEffect(() => {
    if (editingContact) {
      setName(editingContact.name)
      setPhone(editingContact.phone)
      setEmail(editingContact.email)
    } else {
      setName('')
      setPhone('')
      setEmail('')
    }
    setError('')
  }, [editingContact])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setError('Все поля обязательны')
      return
    }

    setError('')
    const success = await onSubmit({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    })

    if (success && !editingContact) {
      setName('')
      setPhone('')
      setEmail('')
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>
        {editingContact ? '✏️ Редактировать контакт' : '➕ Новый контакт'}
      </h2>

      <input
        type="text"
        className={styles.input}
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="tel"
        className={styles.input}
        placeholder="Телефон"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <input
        type="email"
        className={styles.input}
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.buttons}>
        <button type="submit" className={styles.btnPrimary}>
          {editingContact ? '💾 Сохранить' : '➕ Добавить'}
        </button>
        {editingContact && (
          <button
            type="button"
            className={styles.btnGhost}
            onClick={onCancel}
          >
            ✖ Отмена
          </button>
        )}
      </div>
    </form>
  )
}