
const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-indigo-800 mb-4">Terms of Service</h1>
          <p className="text-lg text-indigo-600">
            Effective date: August 12, 2025
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8">
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">1. Acceptance of Terms</h2>
                <p className="text-gray-600">
                  By accessing or using the Meal Tracker application ("Service"), you agree to be bound by these Terms of Service. If you disagree with any part of the terms, you may not access the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">2. Use License</h2>
                <p className="text-gray-600 mb-4">
                  Permission is granted to temporarily use Meal Tracker for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
                </p>
                <p className="text-gray-600">
                  Under this license you may not:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mt-2 space-y-2">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose</li>
                  <li>Attempt to reverse engineer any software</li>
                  <li>Remove any copyright or proprietary notations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">3. User Responsibilities</h2>
                <p className="text-gray-600 mb-4">
                  You are responsible for maintaining the confidentiality of your account and password and for restricting access to your device.
                </p>
                <p className="text-gray-600">
                  You agree to accept responsibility for all activities that occur under your account.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">4. Data Ownership</h2>
                <p className="text-gray-600">
                  You retain ownership of all data you enter into Meal Tracker. By using the Service, you grant Meal Tracker a non-exclusive license to process this data solely for the purpose of providing the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">5. Limitation of Liability</h2>
                <p className="text-gray-600 mb-4">
                  In no event shall Meal Tracker, nor its developers, be liable for any damages arising out of the use or inability to use the Service.
                </p>
                <p className="text-gray-600">
                  Meal Tracker is provided "as is" without any warranties of any kind.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">6. Changes to Terms</h2>
                <p className="text-gray-600">
                  Meal Tracker reserves the right to revise these Terms of Service at any time without notice. By using this Service you are agreeing to be bound by the then current version of these Terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">7. Governing Law</h2>
                <p className="text-gray-600">
                  These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.
                </p>
              </section>

              <div className="bg-indigo-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-indigo-800 mb-3">Contact Information</h3>
                <p className="text-gray-700">
                  For any questions about these Terms, please contact us at legal@mealtracker.app
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;