import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Forgot Password? 
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="mb-6 text-center">
            <p className="text-red-600 text-2xl font-medium">
              Password Ariyille?🙆‍♂️<br/> Enikkum ariyilla! 😅
            </p>
            <p className="mt-2 text-gray-600">
              (We don't store passwords anyway - our hamster ate them all 🐹)
            </p>
            <div className="mt-4">
              <p className="text-sm text-gray-500">
                Fun fact: 42% of password reset requests are from people who just needed to turn on Caps Lock.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <Link
              to="/register"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform hover:scale-105"
            >
              Start Over Like It's 1999 🔄
            </Link>
          </div>

          <div className="mt-6 text-center">
            <div className="text-xs text-gray-400 mb-2">
              *Disclaimer: No actual hamsters were harmed in the making of this app
            </div>
            <Link
              to="/login"
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Oh wait! It just came back to me! 🧠
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;