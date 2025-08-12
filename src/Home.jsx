import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from "./Context/AuthContext";

const getStorageKey = (userId) => `lunchMealsByDate_${userId}`;

function getTodayDate() {
  const today = new Date();
  return today.toISOString().slice(0, 10);
}

const LunchCounter = () => {
  const [date, setDate] = useState(getTodayDate());
  const [morning, setMorning] = useState("");
  const [noon, setNoon] = useState("");
  const [night, setNight] = useState("");
  const [meals, setMeals] = useState({ morning: 0, noon: 0, night: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const STORAGE_KEY = getStorageKey(currentUser?.id);

  useEffect(() => {
    const loadMeals = () => {
      try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        const allMeals = storedData ? JSON.parse(storedData) : {};
        const todayMeals = allMeals[date] || { morning: 0, noon: 0, night: 0 };
        setMeals(todayMeals);
      } catch (error) {
        console.error("Failed to load meals data:", error);
        toast.error("Failed to load meals data");
      } finally {
        setIsLoading(false);
      }
    };

    loadMeals();
  }, [date, STORAGE_KEY]);

  useEffect(() => {
    if (isLoading) return;

    const saveMeals = () => {
      try {
        const storedData = localStorage.getItem(STORAGE_KEY);
        const allMeals = storedData ? JSON.parse(storedData) : {};
        allMeals[date] = meals;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(allMeals));
      } catch (error) {
        console.error("Failed to save meals data:", error);
        toast.error("Failed to save meals data");
      }
    };

    saveMeals();
  }, [meals, date, isLoading, STORAGE_KEY]);

  const addMeal = (type) => {
    const value = parseFloat(type === 'morning' ? morning : type === 'noon' ? noon : night);
    if (isNaN(value)) {
      toast.warning("Please enter a valid amount");
      return;
    }

    if (value <= 0) {
      toast.warning("Amount must be greater than zero");
      return;
    }

    setMeals(prev => ({
      ...prev,
      [type]: prev[type] + value
    }));

    if (type === 'morning') setMorning("");
    else if (type === 'noon') setNoon("");
    else setNight("");

    toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} meal added: ₹${value.toFixed(2)}`);
  };

  const resetDay = () => {
    toast.info(
      <div>
        <p>Are you sure you want to reset all meals for this day?</p>
        <div className="flex justify-center gap-4 mt-2">
          <button 
            onClick={() => {
              setMeals({ morning: 0, noon: 0, night: 0 });
              toast.dismiss();
              toast.success("Day reset successfully");
            }}
            className="px-4 py-1 bg-red-500 text-white rounded"
          >
            Yes
          </button>
          <button 
            onClick={() => toast.dismiss()}
            className="px-4 py-1 bg-gray-500 text-white rounded"
          >
            No
          </button>
        </div>
      </div>,
      {
        autoClose: false,
        closeButton: false,
      }
    );
  };

  const total = meals.morning + meals.noon + meals.night;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-8 px-4 sm:px-6">
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-indigo-800 mb-2">
              Daily Meal Tracker
            </h1>
            <p className="text-indigo-600">
              Welcome, {currentUser?.name}
            </p>
          </div>
          <button
            onClick={logout}
            className="py-2 px-4 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-800"
          >
            Logout
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 flex-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-indigo-800">Add Expenses</h2>
              <div className="flex items-center gap-2">
                <label className="text-indigo-700 font-medium">Date:</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="py-2 px-3 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="border-l-4 border-amber-500 pl-4 py-2">
                <label className="block text-gray-700 font-medium mb-2">Morning Amount (₹)</label>
                <div className="flex gap-3">
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={morning}
                    onChange={(e) => setMorning(e.target.value)}
                    className="flex-1 py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    onClick={() => addMeal('morning')}
                    disabled={!morning}
                    className="py-3 px-6 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="border-l-4 border-emerald-500 pl-4 py-2">
                <label className="block text-gray-700 font-medium mb-2">Noon Amount (₹)</label>
                <div className="flex gap-3">
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={noon}
                    onChange={(e) => setNoon(e.target.value)}
                    className="flex-1 py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    onClick={() => addMeal('noon')}
                    disabled={!noon}
                    className="py-3 px-6 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="border-l-4 border-rose-500 pl-4 py-2">
                <label className="block text-gray-700 font-medium mb-2">Night Amount (₹)</label>
                <div className="flex gap-3">
                  <input
                    type="number"
                    placeholder="Enter amount"
                    value={night}
                    onChange={(e) => setNight(e.target.value)}
                    className="flex-1 py-3 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    onClick={() => addMeal('night')}
                    disabled={!night}
                    className="py-3 px-6 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-lg transition disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              </div>

              <button
                onClick={resetDay}
                className="w-full py-3 bg-red-200 hover:bg-red-300 text-red-800 font-semibold rounded-lg transition mt-4"
              >
                Reset Day
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 flex-1">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-indigo-800">
                Daily Summary
              </h2>
              <p className="text-gray-600">
                {new Date(date).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center p-4 bg-amber-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mr-4">
                    <span className="text-amber-800">☀️</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Morning</h3>
                    <p className="text-sm text-gray-500">Breakfast</p>
                  </div>
                </div>
                <div className="text-xl font-bold text-amber-700">₹{meals.morning.toFixed(2)}</div>
              </div>

              <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-4">
                    <span className="text-emerald-800">🌞</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Noon</h3>
                    <p className="text-sm text-gray-500">Lunch</p>
                  </div>
                </div>
                <div className="text-xl font-bold text-emerald-700">₹{meals.noon.toFixed(2)}</div>
              </div>

              <div className="flex justify-between items-center p-4 bg-rose-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center mr-4">
                    <span className="text-rose-800">🌙</span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-700">Night</h3>
                    <p className="text-sm text-gray-500">Dinner</p>
                  </div>
                </div>
                <div className="text-xl font-bold text-rose-700">₹{meals.night.toFixed(2)}</div>
              </div>
            </div>

            <div className="bg-indigo-50 rounded-xl p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-indigo-800">Daily Total</h3>
                <div className="text-3xl font-bold text-indigo-700">₹{total.toFixed(2)}</div>
              </div>
              <div className="text-sm text-gray-600">
                Updated at {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/monthly")}
                className="py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg transition flex-1 min-w-[200px]"
              >
                View Monthly Summary
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LunchCounter;