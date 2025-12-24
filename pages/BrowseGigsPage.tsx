
import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { Gig } from '../types';
import GigCard from '../components/gigs/GigCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const BrowseGigsPage: React.FC = () => {
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGigs = async () => {
      setLoading(true);
      setError(null);
      
      const { data, error } = await supabase
        .from('gigs')
        .select(`
          *,
          users ( name )
        `)
        .order('created_at', { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setGigs(data as Gig[] || []);
      }
      setLoading(false);
    };

    fetchGigs();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Browse AI Automation Gigs</h1>
      {loading && <LoadingSpinner />}
      {error && <p className="text-red-500">Error: {error}</p>}
      
      {!loading && !error && gigs.length === 0 && (
        <p className="text-gray-600">No gigs available at the moment. Check back later!</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {gigs.map((gig) => (
          <GigCard key={gig.id} gig={gig} />
        ))}
      </div>
    </div>
  );
};

export default BrowseGigsPage;
