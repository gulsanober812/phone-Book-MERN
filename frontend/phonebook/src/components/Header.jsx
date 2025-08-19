import { Link } from 'react-router-dom';
import { FaStar, FaBars, FaUser } from 'react-icons/fa';
import { useState } from 'react';



const Header = ({ favorites }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-purple-800 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-purple-500 rounded-full w-10 h-10 flex items-center justify-center">
              <FaUser className="text-white" />
            </div> 
            <span className="text-xl font-bold hidden sm:block">PhoneBook</span>
          </Link> 

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="hover:text-blue-300 transition-colors">
              Home
            </Link>
            <Link to="/add" className="hover:text-blue-300 transition-colors">
              Add Contact
            </Link>
            
            {/* Favorites Section */}
            <div className="flex items-center space-x-2">
              <FaStar className="text-yellow-400" />
              <span>Favorites:</span>
              <div className="flex -space-x-2">
                {favorites.slice(0, 5).map(contact => (
                  <Link 
                    key={contact._id} 
                    to={`/edit/${contact._id}`}
                    className="bg-gray-200 border-2 border-gray-800 rounded-full w-8 h-8 flex items-center justify-center text-gray-800 font-bold text-sm hover:scale-110 transition-transform"
                    title={contact.name}
                  >
                    {contact.name.charAt(0)}
                  </Link>
                ))}
                {favorites.length > 5 && (
                  <div className="bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center text-xs">
                    +{favorites.length - 5}
                  </div>
                )}
                {favorites.length === 0 && (
                  <span className="text-gray-400 text-sm">None</span>
                )}
              </div>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-2xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <FaBars />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="hover:text-blue-300 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/add" 
                className="hover:text-blue-300 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Add Contact
              </Link>
              
              <div className="pt-4 border-t border-gray-700">
                <div className="flex items-center space-x-2">
                  <FaStar className="text-yellow-400" />
                  <span>Favorites:</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {favorites.map(contact => (
                    <Link 
                      key={contact._id} 
                      to={`/edit/${contact._id}`}
                      className="bg-gray-200 border-2 border-gray-800 rounded-full w-8 h-8 flex items-center justify-center text-gray-800 font-bold text-sm"
                      title={contact.name}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {contact.name.charAt(0)}
                    </Link>
                  ))}
                  {favorites.length === 0 && (
                    <span className="text-gray-400 text-sm">No favorites</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;