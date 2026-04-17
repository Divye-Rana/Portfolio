import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-card py-8 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-gray-400 mb-4 md:mb-0">
          © {new Date().getFullYear()} Divye Rana. All rights reserved.
        </div>
        <div className="flex space-x-6">
          <a href="https://github.com/Divye-Rana" className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer" title="GitHub">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/divye-rana" className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors" title="Email">
            <FaEnvelope className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
