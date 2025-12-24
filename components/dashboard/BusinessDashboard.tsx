
import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Need } from '../../types';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import NeedForm from '../needs/NeedForm';
import Card from '../common/Card';

const BusinessDashboard: React.FC = () => {
  const { user } = useAuth();
  const [needs, setNeeds] = useState<Need[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchNeeds = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('needs')
      .select('*')
      .eq('business_id', user.id)
      .order('created_at', { ascending: false });
      
    if (error) {
      setError(error.message);
    } else {
      setNeeds(data || []);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchNeeds();
  }, [fetchNeeds]);

  const handleFormClose = () => {
    setShowForm(false);
    fetchNeeds();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Automation Needs</h1>
        <Button onClick={() => setShowForm(true)}>Post a New Need</Button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl">
            <h2 className="text-2xl font-bold mb-4">Post a New Automation Need</h2>
            <NeedForm onFormSubmit={handleFormClose} />
             <Button onClick={handleFormClose} variant="secondary" className="mt-4">Close</Button>
          </div>
        </div>
      )}

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500">Error: {error}</p>}

      {!loading && !error && needs.length === 0 && (
         <Card>
          <div className="p-6 text-center">
            <p className="text-gray-600">You haven't posted any needs yet.</p>
            <Button onClick={() => setShowForm(true)} className="mt-4">
              Post your first need
            </Button>
          </div>
        </Card>
      )}

      <div className="space-y-4">
        {needs.map((need) => (
          <Card key={need.id}>
             <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">{need.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{need.description}</p>
              <p className="mt-2 font-bold text-green-600">Budget: ${need.budget}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default BusinessDashboard;
