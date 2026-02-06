import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-warm-beige shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="text-2xl font-bold text-gray-800">
            Petal & Bloom
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#collections" className="text-gray-700 hover:text-soft-pink transition-colors duration-300">
              Collections
            </a>
            <a href="#about" className="text-gray-700 hover:text-soft-pink transition-colors duration-300">
              About
            </a>
            <a href="#reviews" className="text-gray-700 hover:text-soft-pink transition-colors duration-300">
              Reviews
            </a>
            <button className="bg-soft-pink text-white px-6 py-2 rounded-full hover:bg-pink-400 transition-all duration-300 shadow-md hover:shadow-lg">
              Shop Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <a href="#collections" className="block text-gray-700 hover:text-soft-pink transition-colors duration-300">
              Collections
            </a>
            <a href="#about" className="block text-gray-700 hover:text-soft-pink transition-colors duration-300">
              About
            </a>
            <a href="#reviews" className="block text-gray-700 hover:text-soft-pink transition-colors duration-300">
              Reviews
            </a>
            <button className="bg-soft-pink text-white px-6 py-2 rounded-full hover:bg-pink-400 transition-all duration-300 shadow-md w-full">
              Shop Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
