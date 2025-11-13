"use client";

import { ReactNode } from 'react';
import Header from './Header';
import AuthModal from './AuthModal';
import { useAuth } from '../context/AuthContext';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { showAuthModal } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      
      {/* Header only when login/register modal is NOT open */}
      {!showAuthModal && <Header />}

      {/* Page Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer only when modal is NOT open */}
      {!showAuthModal && <Footer />}

      {/* Auth Modal */}
      <AuthModal />
    </div>
  );
}
