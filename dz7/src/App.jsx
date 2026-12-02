import { useState, useEffect } from 'react'
import { ContactForm, ContactList } from './components'

import {
  getContacts,
  addContact,
  updateContact,
  toggleFavorite,
  deleteContact,
} from './api/contactsFetch'

import styles from './App.module.css'

function App() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingContact, setEditingContact] = useState(null)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getContacts()
        setContacts(data)
      } catch (err) {
        setError(
          'Не удалось загрузить контакты. Проверьте, что json-server запущен (npm run server).',
        )
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const handleAdd = async (data) => {
    try {
      const created = await addContact({ ...data, favorite: false })
      setContacts((prev) => [created, ...prev])
      return true
    } catch (err) {
      alert('Не удалось добавить контакт')
      return false
    }
  }

  const handleUpdate = async (data) => {
    try {
      const existing = contacts.find((c) => c.id === editingContact.id)
      const updated = await updateContact(editingContact.id, {
        ...existing,
        ...data,
      })
      setContacts((prev) =>
        prev.map((c) => (c.id === editingContact.id ? updated : c)),
      )
      setEditingContact(null)
      return true
    } catch (err) {
      alert('Не удалось обновить контакт')
      return false
    }
  }

  const handleToggleFavorite = async (contact) => {
    try {
      const updated = await toggleFavorite(contact.id, !contact.favorite)
      setContacts((prev) =>
        prev.map((c) => (c.id === contact.id ? updated : c)),
      )
    } catch (err) {
      alert('Не удалось изменить избранное')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Удалить этот контакт?')) return
    try {
      await deleteContact(id)
      setContacts((prev) => prev.filter((c) => c.id !== id))
    } catch (err) {
      alert('Не удалось удалить контакт')
    }
  }

  const handleSubmit = (data) => {
    return editingContact ? handleUpdate(data) : handleAdd(data)
  }

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <h1 className={styles.title}>📞 Телефонная книга</h1>

        <ContactForm
          onSubmit={handleSubmit}
          editingContact={editingContact}
          onCancel={() => setEditingContact(null)}
        />

        {loading && (
          <div className={styles.loading}>
            <div className={styles.spinner} />
            <p>Загрузка контактов…</p>
          </div>
        )}

        {error && <p className={styles.error}>{error}</p>}

        {!loading && !error && (
          <ContactList
            contacts={contacts}
            onEdit={setEditingContact}
            onDelete={handleDelete}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
      </div>
    </div>
  )
}

export default App