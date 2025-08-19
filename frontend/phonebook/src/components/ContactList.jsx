import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaStar } from 'react-icons/fa';

const ContactList = ({ contacts, onDelete, onToggleFavorite }) => {
  if (contacts.length === 0) {
    return <p className="text-center mt-8">No contacts found</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {contacts.map(contact => (
        <div 
          key={contact._id} 
          className="bg-zinc-40 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-gray-800">{contact.name}</h3>
            {contact.favorite && (
              <FaStar className="text-yellow-400" size={20} title="Favorite" />
            )}
          </div>
          
          <p className="text-gray-600 mt-2">{contact.email}</p>
          <p className="text-gray-600">{contact.phone}</p>
          
          <div className="flex justify-end mt-4 space-x-2">
            <button 
              onClick={() => onToggleFavorite(contact._id)}
              className={`${
                contact.favorite ? 'text-yellow-400' : 'text-gray-400'
              } hover:text-yellow-300`}
              title={contact.favorite ? "Remove from favorites" : "Add to favorites"}
            >
              <FaStar size={20} />
            </button>
            
            <Link 
              to={`/edit/${contact._id}`}
              className="text-blue-500 hover:text-blue-700"
            >
              <FaEdit size={20} />
            </Link>
            
            <button 
              onClick={() => onDelete(contact._id)}
              className="text-red-500 hover:text-red-700"
            >
              <FaTrash size={20} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;