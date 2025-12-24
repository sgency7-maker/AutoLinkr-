
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from './Button';

const Header: React.FC = () => {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-2xl font-bold text-green-600">
            AutoLinkr
          </Link>
          <nav className="flex items-center space-x-4">
            <Link to="/gigs" className="text-gray-600 hover:text-green-600">
              Browse Gigs
            </Link>
            {profile ? (
              <>
                <Link to="/dashboard" className="text-gray-600 hover:text-green-600">
                  Dashboard
                </Link>
                <Button onClick={handleSignOut} variant="secondary">
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-green-600">
                  Login
                </Link>
                <Link to="/signup">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
