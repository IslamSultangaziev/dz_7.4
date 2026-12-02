const BASE_URL = 'http://localhost:3000'

export const getContacts = async () => {
  const res = await fetch(`${BASE_URL}/contacts`)
  if (!res.ok) throw new Error('Не удалось получить контакты')
  return res.json()
}

export const getContact = async (id) => {
  const res = await fetch(`${BASE_URL}/contacts/${id}`)
  if (!res.ok) throw new Error('Контакт не найден')
  return res.json()
}

export const addContact = async (contact) => {
  const res = await fetch(`${BASE_URL}/contacts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contact),
  })
  if (!res.ok) throw new Error('Не удалось добавить контакт')
  return res.json()
}

export const updateContact = async (id, contact) => {
  const res = await fetch(`${BASE_URL}/contacts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(contact),
  })
  if (!res.ok) throw new Error('Не удалось обновить контакт')
  return res.json()
}

export const toggleFavorite = async (id, favorite) => {
  const res = await fetch(`${BASE_URL}/contacts/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ favorite }),
  })
  if (!res.ok) throw new Error('Не удалось изменить избранное')
  return res.json()
}

export const deleteContact = async (id) => {
  const res = await fetch(`${BASE_URL}/contacts/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) throw new Error('Не удалось удалить контакт')
  return true
}