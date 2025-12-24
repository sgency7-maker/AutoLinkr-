
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import LoadingSpinner from '../components/common/LoadingSpinner';

const CompleteProfilePage: React.FC = () => {
  const { user, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [role, setRole] = useState<'business' | 'agency'>('business');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        navigate('/login'); // Not authenticated, redirect to login
      } else if (profile) {
        navigate('/dashboard'); // Profile already exists, redirect to dashboard
      } else {
        // Pre-fill name from GitHub metadata if available
        setName(user.user_metadata?.full_name || user.user_metadata?.name || '');
      }
    }
  }, [user, profile, authLoading, navigate]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError("User not found. Please log in again.");
      return;
    }
    setLoading(true);
    setError(null);

    const { error: profileError } = await supabase.from('users').insert({
      id: user.id,
      email: user.email!,
      name,
      country,
      role,
    });

    if (profileError) {
      setError(profileError.message);
      setLoading(false);
    } else {
      // Forcing a hard refresh to ensure the auth context is updated everywhere.
      window.location.href = '/#/dashboard';
    }
  };
  
  if (authLoading || !user) {
    return <LoadingSpinner />;
  }

  return (
    <div className="flex justify-center items-center">
      <Card className="w-full max-w-md">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-center text-gray-800">Complete Your Profile</h2>
          <p className="text-center text-gray-600 mt-2">Welcome! Just a few more details to get started.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-6">
            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            
            <Input label="Full Name" id="name" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Country" id="country" type="text" value={country} onChange={(e) => setCountry(e.target.value)} required />
            
            <div>
              <label className="block text-sm font-medium text-gray-700">I am a...</label>
              <div className="mt-2 flex rounded-md shadow-sm">
                <button
                  type="button"
                  onClick={() => setRole('business')}
                  className={`relative inline-flex items-center justify-center px-4 py-2 w-1/2 rounded-l-md border text-sm font-medium focus:z-10 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 ${role === 'business' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                >
                  Business Owner
                </button>
                <button
                  type="button"
                  onClick={() => setRole('agency')}
                  className={`-ml-px relative inline-flex items-center justify-center px-4 py-2 w-1/2 rounded-r-md border text-sm font-medium focus:z-10 focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 ${role === 'agency' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
                >
                  AI Agency
                </button>
              </div>
            </div>

            <Button type="submit" isLoading={loading} className="w-full">
              Save and Continue
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default CompleteProfilePage;
