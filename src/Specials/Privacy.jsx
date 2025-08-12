
const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-indigo-800 mb-4">Privacy Policy</h1>
          <p className="text-lg text-indigo-600">
            Last updated: August 12, 2025
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8">
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">1. Introduction</h2>
                <p className="text-gray-600 mb-4">
                  Meal Tracker ("we", "us", or "our") operates the Meal Tracker application. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service.
                </p>
                <p className="text-gray-600">
                  We use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in accordance with this policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">2. Data Collection</h2>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Personal Data</h3>
                <p className="text-gray-600 mb-4">
                  While using our Service, we may ask you to provide certain personally identifiable information, including:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-4 space-y-2">
                  <li>Email address</li>
                  <li>Name</li>
                  <li>Meal expense data</li>
                </ul>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Usage Data</h3>
                <p className="text-gray-600">
                  We may also collect information on how the Service is accessed and used ("Usage Data"). This Usage Data may include information such as your device type, browser version, and pages visited.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">3. Data Storage</h2>
                <p className="text-gray-600 mb-4">
                  All your meal data is stored locally on your device using your browser's local storage. We do not store your personal meal data on any external servers.
                </p>
                <p className="text-gray-600">
                  Account information (email and name) is stored in your browser's local storage and is not transmitted to any external servers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">4. Data Security</h2>
                <p className="text-gray-600">
                  The security of your data is important to us but remember that no method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">5. Changes to This Policy</h2>
                <p className="text-gray-600">
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-indigo-800 mb-4">6. Contact Us</h2>
                <p className="text-gray-600">
                  If you have any questions about this Privacy Policy, please contact us at privacy@mealtracker.app
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;