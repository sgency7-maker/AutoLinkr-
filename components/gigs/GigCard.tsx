
import React from 'react';
import { Link } from 'react-router-dom';
import { Gig } from '../../types';
import Card from '../common/Card';

interface GigCardProps {
  gig: Gig;
}

const GigCard: React.FC<GigCardProps> = ({ gig }) => {
  return (
    <Link to={`/gigs/${gig.id}`}>
      <Card className="h-full flex flex-col">
        <div className="p-5 flex-grow">
          <p className="text-sm text-gray-500">{gig.users?.name || 'Agency'}</p>
          <h3 className="text-lg font-semibold text-gray-800 hover:text-green-600 mt-1">
            {gig.title}
          </h3>
          <p className="mt-2 text-sm text-gray-600 line-clamp-3">
            {gig.description}
          </p>
        </div>
        <div className="px-5 py-3 bg-gray-50 border-t">
          <p className="text-right font-bold text-green-600">
            Starting at ${gig.price}
          </p>
        </div>
      </Card>
    </Link>
  );
};

export default GigCard;
