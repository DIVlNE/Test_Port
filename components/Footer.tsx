
import React from 'react';
import { GITHUB_ICON, LINKEDIN_ICON } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-card">
      <div className="container mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between">
        <div className="text-medium-text text-sm">
          &copy; {new Date().getFullYear()} Tan Guo Jing. Designed & Built with ❤️.
        </div>
        <div className="flex items-center space-x-6 mt-4 md:mt-0">
          <a href="https://github.com/DIVlNE" target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-accent transition-colors duration-300" aria-label="View my GitHub profile">
            {GITHUB_ICON}
          </a>
          <a href="https://sg.linkedin.com/in/tan-guo-jing" target="_blank" rel="noopener noreferrer" className="text-medium-text hover:text-accent transition-colors duration-300" aria-label="View my LinkedIn profile">
            {LINKEDIN_ICON}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
