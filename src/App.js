import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const nav = (url) => {
    navigate(url);
    setOpen(false);
  };
  return (
    <nav className="w-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 text-2xl font-extrabold tracking-widest cursor-pointer" onClick={() => nav('/')}>Sneha's Website</div>
          <div className="hidden md:flex gap-8 text-lg font-semibold">
            <button onClick={() => nav('/')} className="hover:text-yellow-200 transition">Home</button>
            <button onClick={() => nav('/about')} className="hover:text-yellow-200 transition">About</button>
            <button onClick={() => nav('/contact')} className="hover:text-yellow-200 transition">Contact</button>
            <button onClick={() => nav('/login')} className="bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 px-4 py-1 rounded hover:opacity-90 transition">Login</button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setOpen(!open)} className="focus:outline-none">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 px-4 pb-4 flex flex-col gap-2 animate-fade-in-down">
          <button onClick={() => nav('/')} className="py-2 text-left hover:text-yellow-200">Home</button>
          <button onClick={() => nav('/about')} className="py-2 text-left hover:text-yellow-200">About</button>
          <button onClick={() => nav('/contact')} className="py-2 text-left hover:text-yellow-200">Contact</button>
          <button onClick={() => nav('/login')} className="py-2 text-left bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 rounded hover:opacity-90">Login</button>
        </div>
      )}
    </nav>
  );
};

function App() {
  return (
    <Router>
  <div className="min-h-screen w-full bg-gray-50 text-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
  <footer className="w-full text-center py-4 text-gray-700 font-semibold bg-gray-100 border-t mt-8">© {new Date().getFullYear()} Sneha's Website. All rights reserved.</footer>
      </div>
    </Router>
  );
}

export default App;
