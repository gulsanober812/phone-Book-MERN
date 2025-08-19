import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import AddContactPage from './pages/AddContactPage';
import EditContactPage from './pages/EditContactPage';
import HomePage from './pages/Homepage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-purple-50">
        <Routes>
          <Route path="/" element={<HomePage/>} />
          <Route path="/add" element={<AddContactPage />} />
          <Route path="/edit/:id" element={<EditContactPage />} />
        </Routes>
        
       </div>
    </Router>
  );
}

export default App;