
import React, { useState } from 'react';
import { supabase } from '../../services/supabase';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';
import Input from '../common/Input';

interface NeedFormProps {
  onFormSubmit: () => void;
}

const NeedForm: React.FC<NeedFormProps> = ({ onFormSubmit }) => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError("You must be logged in to post a need.");
      return;
    }
    setLoading(true);
    setError(null);

    const { error: insertError } = await supabase.from('needs').insert({
      business_id: user.id,
      title,
      description,
      budget,
    });

    if (insertError) {
      setError(insertError.message);
    } else {
      onFormSubmit();
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-500">{error}</p>}
      <Input
        label="Need Title"
        id="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Describe your automation need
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
      <Input
        label="Budget ($)"
        id="budget"
        type="number"
        value={budget}
        onChange={(e) => setBudget(Number(e.target.value))}
        required
      />
      <Button type="submit" isLoading={loading} className="w-full">
        Post Need
      </Button>
    </form>
  );
};

export default NeedForm;
