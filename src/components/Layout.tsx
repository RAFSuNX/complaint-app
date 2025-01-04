import { ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/Button';
import { Flag, LogOut, User, Shield, Menu, X } from 'lucide-react';
import { WarningBanner } from './warning/WarningBanner';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, userProfile, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header content */}
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center">
              <Link to="/" className="flex items-center text-green-600">
                <Flag className="h-8 w-8" />
                <span className="ml-2 text-xl font-bold">BD Complaints</span>
              </Link>
            </div>
            
            {/* Mobile menu button */}
            <div className="flex sm:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-500 hover:text-gray-600"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>

            {/* Desktop navigation */}
            <div className="hidden sm:flex items-center space-x-4">
              <Link to="/submit">
                <Button variant="primary">Submit Complaint</Button>
              </Link>
              <Link to="/track">
                <Button variant="outline">Track Complaint</Button>
              </Link>
              
              {user ? (
                <>
                  {userProfile?.role === 'admin' && (
                    <Link to="/admin">
                      <Button variant="ghost">
                        <Shield className="h-5 w-5" />
                      </Button>
                    </Link>
                  )}
                  <Link to="/dashboard">
                    <Button variant="ghost">
                      <User className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Button variant="ghost" onClick={signOut}>
                    <LogOut className="h-5 w-5" />
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/signin">
                    <Button variant="secondary">Sign In</Button>
                  </Link>
                  <Link to="/signup">
                    <Button variant="outline">Sign Up</Button>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile navigation */}
          {isMenuOpen && (
            <div className="sm:hidden border-t border-gray-200 py-4 space-y-4">
              <Link 
                to="/submit" 
                className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                onClick={toggleMenu}
              >
                Submit Complaint
              </Link>
              <Link 
                to="/track"
                className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                onClick={toggleMenu}
              >
                Track Complaint
              </Link>
              
              {user ? (
                <>
                  {userProfile?.role === 'admin' && (
                    <Link 
                      to="/admin"
                      className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                      onClick={toggleMenu}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <Link 
                    to="/dashboard"
                    className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                    onClick={toggleMenu}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      toggleMenu();
                    }}
                    className="block w-full text-left px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/signin"
                    className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                    onClick={toggleMenu}
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/signup"
                    className="block px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50"
                    onClick={toggleMenu}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          )}
        </nav>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <WarningBanner />
      </div>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-500">
            © {new Date().getFullYear()} BD Complaints. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}