import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaInstagram, FaUtensils } from "react-icons/fa";


const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-indigo-900 to-indigo-950 text-white pt-12 pb-6 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <FaUtensils className="text-2xl text-indigo-300" />
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-200">
                Meal Tracker
              </span>
            </div>
            <p className="text-indigo-300 leading-relaxed">
              Your personal nutrition companion helping you track meals, manage budgets, and maintain a healthy lifestyle.
            </p>
           <div className="flex space-x-4">
            <a
                href="https://www.instagram.com/ci.naney"
                className="text-indigo-300 hover:text-white transition-colors"
                aria-label="Instagram"
            >
                <FaInstagram className="text-xl" />
            </a>
            <a
                href="https://github.com/sinan-prvt"
                className="text-indigo-300 hover:text-white transition-colors"
                aria-label="GitHub"
            >
                <FaGithub className="text-xl" />
            </a>
            <a
                href="https://www.linkedin.com/in/mohamed-sinan-75107a364"
                className="text-indigo-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
            >
                <FaLinkedin className="text-xl" />
            </a>
           </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white border-b border-indigo-700 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/" 
                  className="text-indigo-300 hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/monthly" 
                  className="text-indigo-300 hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  <span>Monthly Summary</span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/profile" 
                  className="text-indigo-300 hover:text-white transition-colors flex items-center space-x-2"
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  <span>Profile</span>
                </Link>
              </li>
            </ul>
          </div>

         <div>
  <h4 className="text-lg font-semibold mb-4 text-white border-b border-indigo-700 pb-2">
    Resources
  </h4>
  <ul className="space-y-3">
    <li>
      <Link
        to="/help-center"
        className="text-indigo-300 hover:text-white transition-colors flex items-center space-x-2"
      >
        <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
        <span>Help Center</span>
      </Link>
    </li>
    <li>
      <Link
        to="/privacy-policy"
        className="text-indigo-300 hover:text-white transition-colors flex items-center space-x-2"
      >
        <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
        <span>Privacy Policy</span>
      </Link>
    </li>
    <li>
      <Link
        to="/terms-of-service"
        className="text-indigo-300 hover:text-white transition-colors flex items-center space-x-2"
      >
        <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
        <span>Terms of Service</span>
      </Link>
    </li>
  </ul>
</div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-white border-b border-indigo-700 pb-2">
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 mt-1 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span className="text-indigo-300">support@mealtracker.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 mt-1 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span className="text-indigo-300">+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-indigo-800 mt-12 pt-6 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-indigo-400 mb-4 md:mb-0">
              &copy; {currentYear} Meal Tracker. All rights reserved.
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-indigo-400">Developed with</span>
              <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path>
              </svg>
              <span className="text-indigo-300 font-medium">by Mohamed Sinan</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;