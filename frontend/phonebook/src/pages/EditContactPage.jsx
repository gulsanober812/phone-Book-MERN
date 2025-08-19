import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ContactForm from '../components/ContactForm';
import Alert from '../components/Alert';
import { getContacts , updateContact } from '../services/api';

const EditContactPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);
  const [alert, setAlert] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // Fetch all favorites for header
  useEffect(() => {
    const fetchAllContacts = async () => {
      try {
        const response = await getContacts();
        const favs = response.data.filter(contact => contact.favorite);
        setFavorites(favs);
      } catch (error) {
        console.error("Failed to load favorites", error);
      }
    };
    
    fetchAllContacts();
  }, []);

  // Fetch the specific contact to edit
  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await getContacts();
        const foundContact = response.data.find(c => c._id === id);
        if (foundContact) {
          setContact(foundContact);
        } else {
          navigate('/');
        }
      } catch (error) {
        showAlert('error', 'Failed to load contact');
      }
    };

    fetchContact();
  }, [id, navigate]);

  const handleSubmit = async (updatedContact) => {
    try {
      await updatedContact(id , updatedContact);
      // await updateContact(id, updatedContact);
      navigate('/', { state: { message: 'Contact updated successfully!' } });
    } catch (error) {
      showAlert('error', 'Failed to update contact');
    }
  };

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 3000);
  };

  if (!contact) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header favorites={favorites} />
        <main className="flex-grow container mx-auto px-4 py-8 text-center">
          <p>Loading contact...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header favorites={favorites} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Edit Contact</h1>
          
          {alert && (
            <Alert 
              type={alert.type} 
              message={alert.message} 
              onClose={() => setAlert(null)} 
            />
          )}
          
          <ContactForm 
            initialData={contact} 
            onSubmit={handleSubmit} 
            buttonText="Update Contact" 
          />
        </div>
      </main>
      
      <footer className="py-4 bg-gray-100 text-center text-gray-600">
        © {new Date().getFullYear()} Contact Manager
      </footer>
    </div>
  );
};

export default EditContactPage;