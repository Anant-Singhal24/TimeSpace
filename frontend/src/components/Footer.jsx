import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-dark-200 py-6 transition-colors duration-300">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            &copy; {new Date().getFullYear()} TimeSpace - Code Complexity
            Analyzer
          </p>
          <div className="mt-4 sm:mt-0">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Built with React, Tailwind CSS, and Node.js
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
