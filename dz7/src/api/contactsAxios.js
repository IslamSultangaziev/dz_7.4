import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: { 'Content-Type': 'application/json' },
})

export const getContacts = async () => {
  const { data } = await api.get('/contacts')
  return data
}

export const getContact = async (id) => {
  const { data } = await api.get(`/contacts/${id}`)
  return data
}

export const addContact = async (contact) => {
  const { data } = await api.post('/contacts', contact)
  return data
}

export const updateContact = async (id, contact) => {
  const { data } = await api.put(`/contacts/${id}`, contact)
  return data
}

export const toggleFavorite = async (id, favorite) => {
  const { data } = await api.patch(`/contacts/${id}`, { favorite })
  return data
}

export const deleteContact = async (id) => {
  await api.delete(`/contacts/${id}`)
  return true
}