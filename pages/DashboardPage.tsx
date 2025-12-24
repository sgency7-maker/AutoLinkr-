
import React from 'react';
import { useAuth } from '../hooks/useAuth';
import AgencyDashboard from '../components/dashboard/AgencyDashboard';
import BusinessDashboard from '../components/dashboard/BusinessDashboard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const DashboardPage: React.FC = () => {
  const { profile, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!profile) {
    return <p className="text-center text-red-500">Could not load user profile. Please try logging in again.</p>;
  }

  return (
    <div>
      {profile.role === 'agency' && <AgencyDashboard />}
      {profile.role === 'business' && <BusinessDashboard />}
    </div>
  );
};

export default DashboardPage;
