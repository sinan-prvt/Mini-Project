import React from 'react';
import { useAuth } from '../Context/AuthContext';

const Profile = () => {
  const { currentUser, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-8">
        <div className="text-center mb-8">
          <div className="w-24 h-24 rounded-full bg-indigo-100 mx-auto flex items-center justify-center text-4xl text-indigo-600 mb-4">
            {currentUser?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <h2 className="text-2xl font-bold text-gray-800">{currentUser?.name || 'User'}</h2>
          <p className="text-gray-600">{currentUser?.email}</p>
        </div>
        
        <div className="space-y-4">
          <div className="border-b pb-4">
            <h3 className="text-sm font-medium text-gray-500">Account Created</h3>
            <p className="mt-1 text-sm text-gray-900">
              {new Date(currentUser?.createdAt).toLocaleDateString()}
            </p>
          </div>
          
          <button
            onClick={logout}
            className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;