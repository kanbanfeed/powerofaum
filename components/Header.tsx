"use client";

import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function Header() {
  const { user, logout, setShowAuthModal, setAuthMode } = useAuth();

  const handleLoginClick = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const handleRegisterClick = () => {
    setAuthMode('register');
    setShowAuthModal(true);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            {/* <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-green-800 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🕉️</span>
            </div> */}
            <span className="text-2xl font-bold text-green-700">PowerOfAum</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-green-600 font-medium transition duration-200">
              Home
            </Link>
            <Link href="/courses" className="text-gray-700 hover:text-green-600 font-medium transition duration-200">
              Courses
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-green-600 font-medium transition duration-200">
              Blog
            </Link>
            {user && (
              <Link href="/dashboard" className="text-gray-700 hover:text-green-600 font-medium transition duration-200">
                Dashboard
              </Link>
            )}
          </nav>

          {/* Auth Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-gray-700 hidden sm:inline">Welcome, {user.name}</span>
                <button 
                  onClick={() => logout()}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-200 text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-3">
                <button 
                  onClick={handleLoginClick}
                  className="border border-green-600 text-green-600 px-4 py-2 rounded-lg hover:bg-green-50 transition duration-200 text-sm"
                >
                  Login
                </button>
                <button 
                  onClick={handleRegisterClick}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-200 text-sm"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex md:hidden space-x-6 mt-4 justify-center border-t pt-4">
          <Link href="/" className="text-gray-700 hover:text-green-600 text-sm">Home</Link>
          <Link href="/courses" className="text-gray-700 hover:text-green-600 text-sm">Courses</Link>
          <Link href="/blog" className="text-gray-700 hover:text-green-600 text-sm">Blog</Link>
          {user && (
            <Link href="/dashboard" className="text-gray-700 hover:text-green-600 text-sm">Dashboard</Link>
          )}
        </nav>
      </div>
    </header>
  );
}