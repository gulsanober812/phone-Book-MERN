import axios from 'axios';

// Use this for development
const API_URL = 'http://localhost:5000/contacts';

// If you set up environment variables in Vite
// const API_URL = import.meta.env.VITE_API_BASE_URL + '/contacts';

export const getContacts = () => axios.get(API_URL);
export const createContact = (contact) => axios.post(API_URL, contact);
export const updateContact = (id, contact) => axios.put(`${API_URL}/${id}`, contact);
export const deleteContact = (id) => axios.delete(`${API_URL}/${id}`);
export const toggleFavorite = (id) => axios.patch(`${API_URL}/${id}/favorite`);