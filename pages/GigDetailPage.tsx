
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { Gig } from '../types';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';

const GigDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { profile } = useAuth();
  const [gig, setGig] = useState<Gig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const fetchGig = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from('gigs')
        .select('*, users ( name, country )')
        .eq('id', id)
        .single();

      if (error) {
        setError(error.message);
      } else {
        setGig(data as Gig);
      }
      setLoading(false);
    };

    fetchGig();
  }, [id]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile || !gig || !message) return;
    setIsSending(true);

    const { error } = await supabase.from('messages').insert({
      sender_id: profile.id,
      receiver_id: gig.agency_id,
      message,
    });
    
    if (error) {
      alert('Error sending message: ' + error.message);
    } else {
      setMessageSent(true);
      setMessage('');
    }
    setIsSending(false);
  };
  
  if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (!gig) return <p>Gig not found.</p>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <div className="bg-white p-6 rounded-lg shadow">
          <h1 className="text-3xl font-bold text-gray-800">{gig.title}</h1>
          <p className="text-gray-500 mt-2">Category: {gig.category}</p>
          <div className="mt-6 border-t pt-6">
            <h2 className="text-xl font-semibold text-gray-800">About this Gig</h2>
            <p className="mt-2 text-gray-600 whitespace-pre-wrap">{gig.description}</p>
          </div>
        </div>
      </div>
      <div>
        <div className="bg-white p-6 rounded-lg shadow sticky top-8">
          <p className="text-2xl font-bold text-green-600">${gig.price}</p>
          <p className="text-gray-600 mt-1">Starting price</p>
          <div className="mt-6 border-t pt-4">
            <h3 className="font-semibold text-gray-800">About the Agency</h3>
            <p className="mt-1 text-gray-600">{gig.users?.name}</p>
            <p className="text-sm text-gray-500">{gig.users?.country}</p>
          </div>

          {profile?.role === 'business' && (
            <div className="mt-6">
              {messageSent ? (
                <div className="text-center p-4 bg-green-100 text-green-800 rounded-md">
                  Message Sent!
                </div>
              ) : (
                <form onSubmit={handleSendMessage}>
                  <textarea
                    rows={4}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
                    placeholder="Send a message to this agency..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                  <Button type="submit" isLoading={isSending} className="w-full mt-2">
                    Contact Agency
                  </Button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GigDetailPage;
