import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Dumbbell, Menu, X } from 'lucide-react';

// Page imports
import HomePage from './pages/home';
import AboutPage from './pages/about';
import ProductsPage from './pages/product';
import ContactPage from './pages/contact';
import logo from "./assets/logo.png"

// --- NAVIGATION DATA ---
const NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Contact', path: '/contact' },
];

// =================================================================
// --- MAIN APP COMPONENT ---
// =================================================================

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans">

        {/* Header/Navigation */}
        <header className="sticky top-0 z-50 bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <div className="flex-shrink-0">
    <Link
        to="/"
        className="flex items-center text-2xl font-bold text-red-700 tracking-wider focus:outline-none group" 
        /* Added 'group' for potential hover effects */
    >
        <img 
            src={logo} 
            alt="Crimson International Logo" 
            className="
                h-8 w-auto mr-2 sm:h-10 
                transition-transform duration-300 ease-in-out
                group-hover:scale-105 group-hover:drop-shadow-md
            "
        />
        <span className="
            text-2xl font-extrabold text-red-700
            transition-colors duration-300
            group-hover:text-red-600
        ">
            Crimson 
        </span>
        <span className="hidden sm:inline ml-1 text-gray-800 font-semibold">
            International
        </span>
    </Link>
</div>
              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-8">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-gray-600 hover:text-red-700 transition duration-150 ease-in-out font-medium uppercase text-sm tracking-wider pb-1"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-gray-600 hover:text-red-700 focus:outline-none"
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-100 bg-white">
              <nav className="px-2 pt-2 pb-4 space-y-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-700 transition duration-150"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </header>

        {/* ROUTES */}
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Optional: 404 fallback */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="md:flex md:justify-between md:items-center">
              <div className="mb-4 md:mb-0">
                <h4 className="text-xl font-bold text-red-400">Crimson International</h4>
                <p className="text-sm text-gray-400 mt-1">Sporting Solutions, Quality Assured.</p>
              </div>
              
              <div className="flex space-x-6 text-sm">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="text-gray-400 hover:text-red-400 transition"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-8 border-t border-gray-700 pt-4 text-center">
              <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} Crimson International. All rights reserved. Registered MSME.</p>
            </div>
          </div>
        </footer>

      </div>
    </Router>
  );
};

export default App;
