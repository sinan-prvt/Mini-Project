
const HelpCenter = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-indigo-800 mb-4">Help Center</h1>
          <p className="text-lg text-indigo-600 max-w-2xl mx-auto">
            Find answers to common questions about using Meal Tracker
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">Getting Started</h2>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">How do I add my first meal?</h3>
                    <p className="text-gray-600">
                      Navigate to the home page, select the date, enter the amount spent in the appropriate meal field (morning, noon, or night), and click "Add".
                    </p>
                  </div>
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Can I edit past entries?</h3>
                    <p className="text-gray-600">
                      Yes! Simply navigate to the date using the date picker, and update the meal amounts as needed.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">Account Management</h2>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">How do I reset my password?</h3>
                    <p className="text-gray-600">
                      Currently, password reset requires creating a new account. We're working on implementing password recovery.
                    </p>
                  </div>
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Is my data secure?</h3>
                    <p className="text-gray-600">
                      All your data is stored locally on your device. For added security, we recommend not sharing your device with others.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">Troubleshooting</h2>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">My data disappeared!</h3>
                    <p className="text-gray-600">
                      This usually happens when browser cache is cleared. Always export your data for backup.
                    </p>
                  </div>
                  <div className="border-b pb-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">The app is slow to load</h3>
                    <p className="text-gray-600">
                      Try clearing your browser cache or using a different browser. We recommend Chrome or Firefox.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-indigo-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-indigo-800 mb-3">Still need help?</h3>
                <p className="text-gray-700 mb-4">
                  Contact our support team at support@mealtracker.app
                </p>
                <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;