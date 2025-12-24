
import React, { useState, useEffect } from 'react';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import { Gig } from '../../types';
import Button from '../common/Button';
import Input from '../common/Input';

interface GigFormProps {
  gig?: Gig | null;
  onFormSubmit: () => void;
}

const GigForm: React.FC<GigFormProps> = ({ gig, onFormSubmit }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (gig) {
      setTitle(gig.title);
      setDescription(gig.description);
      setPrice(gig.price);
      setCategory(gig.category);
    }
  }, [gig]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError("You must be logged in to create a gig.");
      return;
    }
    setLoading(true);
    setError(null);

    const gigData = {
      agency_id: user.id,
      title,
      description,
      price,
      category,
    };

    let result;
    if (gig) {
      // Update existing gig
      result = await supabase
        .from('gigs')
        .update(gigData)
        .eq('id', gig.id);
    } else {
      // Create new gig
      result = await supabase.from('gigs').insert(gigData);
    }

    if (result.error) {
      setError(result.error.message);
    } else {
      onFormSubmit();
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-500">{error}</p>}
      <Input
        label="Gig Title"
        id="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Price ($)"
          id="price"
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          required
        />
        <Input
          label="Category"
          id="category"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="e.g., Chatbots, Data Automation"
          required
        />
      </div>
      <Button type="submit" isLoading={loading} className="w-full">
        {gig ? 'Update Gig' : 'Create Gig'}
      </Button>
    </form>
  );
};

export default GigForm;
