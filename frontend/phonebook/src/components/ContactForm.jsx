import { useState } from 'react';


const ContactForm = ({ initialData = {}, onSubmit, buttonText = 'Save' }) => {
  const [formData, setFormData] = useState({
    name: initialData.name || '',
    email: initialData.email || '',
    phone: initialData.phone || ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto mt-8">
      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2"> Name</label>
        <input
        
          type="text"
          name="name"
          placeholder='   Kulsoom'
          value={formData.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded shadow appearance-none"
          required
        />
      </div>
      
      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">Email</label>
        <input
          type="email"
          name="email"
          placeholder='kulsoom309@gmail.com'
          value={formData.email}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded shadow appearance-none"
          required
        />
      </div>
      
      <div className="mb-6">
        <label className="block text-gray-700 font-bold mb-2">Phone</label>
        <input
          type="tel"
          name="phone"
          placeholder='+9203-684873672'
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded shadow appearance-none"
          required
        />
      </div>
      
      <button
        type="submit"
        className="bg-purple-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        {buttonText}
      </button>
    </form>
  );
};

export default ContactForm;