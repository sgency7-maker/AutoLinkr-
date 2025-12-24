
import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Gig } from '../../types';
import Button from '../common/Button';
import LoadingSpinner from '../common/LoadingSpinner';
import GigForm from '../gigs/GigForm';
import Card from '../common/Card';

const AgencyDashboard: React.FC = () => {
  const { user } = useAuth();
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingGig, setEditingGig] = useState<Gig | null>(null);

  const fetchGigs = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);

    const { data, error } = await supabase
      .from('gigs')
      .select('*')
      .eq('agency_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      setError(error.message);
      console.error(error);
    } else {
      setGigs(data || []);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchGigs();
  }, [fetchGigs]);

  const handleDelete = async (gigId: string) => {
    if (window.confirm('Are you sure you want to delete this gig?')) {
      const { error } = await supabase.from('gigs').delete().eq('id', gigId);
      if (error) {
        alert('Error deleting gig: ' + error.message);
      } else {
        fetchGigs();
      }
    }
  };

  const handleEdit = (gig: Gig) => {
    setEditingGig(gig);
    setShowForm(true);
  };
  
  const handleFormClose = () => {
    setShowForm(false);
    setEditingGig(null);
    fetchGigs();
  };

  const openNewGigForm = () => {
    setEditingGig(null);
    setShowForm(true);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">My Gigs</h1>
        <Button onClick={openNewGigForm}>
          Create New Gig
        </Button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-2xl">
            <h2 className="text-2xl font-bold mb-4">{editingGig ? 'Edit Gig' : 'Create New Gig'}</h2>
            <GigForm gig={editingGig} onFormSubmit={handleFormClose} />
            <Button onClick={handleFormClose} variant="secondary" className="mt-4">Close</Button>
          </div>
        </div>
      )}

      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500">Error: {error}</p>}
      
      {!loading && !error && gigs.length === 0 && (
        <Card>
          <div className="p-6 text-center">
            <p className="text-gray-600">You haven't created any gigs yet.</p>
            <Button onClick={openNewGigForm} className="mt-4">
              Create your first gig
            </Button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gigs.map((gig) => (
          <Card key={gig.id}>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800">{gig.title}</h3>
              <p className="mt-2 text-sm text-gray-600">Category: {gig.category}</p>
              <p className="font-bold text-green-600">${gig.price}</p>
            </div>
            <div className="px-5 py-3 bg-gray-50 border-t flex justify-end space-x-2">
              <Button onClick={() => handleEdit(gig)} variant="secondary">Edit</Button>
              <Button onClick={() => handleDelete(gig.id)} variant="danger">Delete</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AgencyDashboard;
