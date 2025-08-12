import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext";

const getStorageKey = (userId) => `lunchMealsByDate_${userId}`;

function getDaysInMonth(year, month) {
  const date = new Date(year, month, 1);
  const days = [];
  while (date.getMonth() === month) {
    days.push(new Date(date).toISOString().slice(0, 10));
    date.setDate(date.getDate() + 1);
  }
  return days;
}

export default function MonthlySummary() {
  const navigate = useNavigate();
  const [mealsByDate, setMealsByDate] = useState({});
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [loading, setLoading] = useState(true);
  const [mealTotals, setMealTotals] = useState({ morning: 0, noon: 0, night: 0 });
  const { currentUser, logout } = useAuth();

  const STORAGE_KEY = getStorageKey(currentUser?.id);

  useEffect(() => {
    const loadData = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        setMealsByDate(stored ? JSON.parse(stored) : {});
      } catch (error) {
        console.error("Failed to load data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [STORAGE_KEY]);

  const daysInMonth = getDaysInMonth(year, month);

  const calcDailyTotal = (date) => {
    const meals = mealsByDate[date] || {};
    return (
      (meals.morning || 0) +
      (meals.noon || 0) +
      (meals.night || 0)
    );
  };

  const monthlyTotal = daysInMonth.reduce(
    (sum, d) => sum + calcDailyTotal(d),
    0
  );

  useEffect(() => {
    const totals = { morning: 0, noon: 0, night: 0 };
    
    daysInMonth.forEach(date => {
      const meals = mealsByDate[date] || {};
      totals.morning += meals.morning || 0;
      totals.noon += meals.noon || 0;
      totals.night += meals.night || 0;
    });
    
    setMealTotals(totals);
  }, [mealsByDate, year, month]);

  function prevMonth() {
    setMonth(prev => {
      if (prev === 0) {
        setYear(year - 1);
        return 11;
      }
      return prev - 1;
    });
  }

  function nextMonth() {
    setMonth(prev => {
      if (prev === 11) {
        setYear(year + 1);
        return 0;
      }
      return prev + 1;
    });
  }

  const monthName = new Date(year, month).toLocaleString("default", {
    month: "long",
  });

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-indigo-800 mb-3">
            Monthly Expense Summary
          </h1>
          <p className="text-lg text-indigo-600 max-w-2xl mx-auto">
            {currentUser?.name}'s meal expenses breakdown
          </p>
        </header>

        <div className="flex flex-col md:flex-row justify-between items-center mb-10 bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <button
              onClick={() => navigate("/")}
              className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
              Back to Daily
            </button>
            <button
              onClick={logout}
              className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
              </svg>
              Logout
            </button>
          </div>
          
          <div className="flex items-center space-x-6">
            <button
              onClick={prevMonth}
              className="p-3 rounded-full bg-indigo-100 hover:bg-indigo-200 transition-colors shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <h2 className="text-2xl font-bold text-indigo-800">
              {monthName} {year}
            </h2>
            
            <button
              onClick={nextMonth}
              className="p-3 rounded-full bg-indigo-100 hover:bg-indigo-200 transition-colors shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <div className="mt-4 md:mt-0">
            <div className="text-lg font-semibold text-indigo-800">
              Total: ₹{monthlyTotal.toFixed(2)}
            </div>
            <div className="text-sm text-indigo-600">
              {daysInMonth.length} days
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-indigo-100">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-indigo-800 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-amber-600 uppercase tracking-wider">Morning</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-emerald-600 uppercase tracking-wider">Noon</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-rose-600 uppercase tracking-wider">Night</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-indigo-800 uppercase tracking-wider">Daily Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {daysInMonth.map((date) => {
                  const dayNum = Number(date.slice(-2));
                  const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
                  const meals = mealsByDate[date] || {};
                  const dailyTotal = calcDailyTotal(date);
                  const isToday = isCurrentMonth && today.getDate() === dayNum;
                  
                  return (
                    <tr 
                      key={date} 
                      className={`hover:bg-indigo-50 ${isToday ? 'bg-blue-50 font-semibold' : ''}`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className={`w-10 h-10 flex items-center justify-center rounded-full ${isToday ? 'bg-indigo-600 text-white' : 'bg-indigo-100 text-indigo-800'}`}>
                            {dayNum}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{dayOfWeek}</div>
                            <div className="text-sm text-gray-500">{date}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-amber-600">
                        {meals.morning ? `₹${meals.morning.toFixed(2)}` : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-emerald-600">
                        {meals.noon ? `₹${meals.noon.toFixed(2)}` : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-rose-600">
                        {meals.night ? `₹${meals.night.toFixed(2)}` : "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-indigo-800">
                        ₹{dailyTotal.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-indigo-50">
                <tr>
                  <td className="px-6 py-4 font-bold text-indigo-800">Monthly Totals</td>
                  <td className="px-6 py-4 text-right font-bold text-amber-600">₹{mealTotals.morning.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-600">₹{mealTotals.noon.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right font-bold text-rose-600">₹{mealTotals.night.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right font-bold text-indigo-800">₹{monthlyTotal.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}