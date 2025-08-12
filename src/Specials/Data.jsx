import React from 'react';
import { useAuth } from '../Context/AuthContext';

const DataExport = () => {
  const { currentUser } = useAuth();
  const STORAGE_KEY = `lunchMealsByDate_${currentUser?.id}`;

  const exportData = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `meal-tracker-data-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-lg font-medium text-gray-900 mb-2">Data Management</h3>
      <button
        onClick={exportData}
        className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Export All Data
      </button>
    </div>
  );
};

export default DataExport;