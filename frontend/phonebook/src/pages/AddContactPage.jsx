import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ContactForm from '../components/ContactForm';
import Alert from '../components/Alert';
import { FaPlus, FaUser } from 'react-icons/fa';
import {createContact  , getContacts} from "../services/api";

// import { createContact, getContacts } from  "./services/api";

const AddContactPage = () => {
  const [alert, setAlert] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  // Fetch favorite contacts for the header
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await getContacts();
        const favs = response.data.filter(contact => contact.favorite);
        setFavorites(favs);
      } catch (error) {
        console.error("Failed to load favorites", error);
      }
    };
    
    fetchFavorites();
  }, []);

  const handleSubmit = async (contact) => {
    try {
 
       await createContact(contact);
      navigate('/', { state: { message: 'Contact added successfully!' } });
    } catch (error) {
      setAlert({ type: 'error', message: 'Failed to add contact' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header favorites={favorites} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-6"> Add New Contact</h1>
          
          {alert && (
            <Alert 
              type={alert.type} 
              message={alert.message} 
              onClose={() => setAlert(null)} 
            />
          )}
          
          <ContactForm 
            onSubmit={handleSubmit} 
            buttonText="Add Contact" 
          />
        </div>
      </main>
      
      <footer className="py-4 bg-purple-500 text-center text-white-600">
        © {new Date().getFullYear()} Contact Manager
      </footer>
    </div>
  );
};

export default AddContactPage;