import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaHome, 
  FaHeart, 
  FaBlog, 
  FaInfoCircle, 
  FaPhone, 
  FaTimes, 
  FaBars,
  FaPaw,
  FaLightbulb,
  FaUser,
  FaBell,
  FaCog
} from 'react-icons/fa';
import DarkModeToggle from './DarkModeToggle';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const navItems = [
    { to: '/', label: 'Home', icon: <FaHome size={20} /> },
    { to: '/adopt', label: 'Adopt Pets', icon: <FaPaw size={20} /> },
    { to: '/favorites', label: 'My Favorites', icon: <FaHeart size={20} /> },
    { to: '/tips', label: 'Care Tips', icon: <FaLightbulb size={20} /> },
    { to: '/blog', label: 'Blog', icon: <FaBlog size={20} /> },
    { to: '/about', label: 'About Us', icon: <FaInfoCircle size={20} /> },
    { to: '/contact', label: 'Contact', icon: <FaPhone size={20} /> },
  ];

  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 40
      }
    },
    closed: {
      x: "-100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 40
      }
    }
  };

  const overlayVariants = {
    open: { opacity: 1 },
    closed: { opacity: 0 }
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 lg:hidden bg-white dark:bg-dark shadow-lg rounded-lg p-3 border border-gray-200 dark:border-gray-700"
      >
        <FaBars className="text-primary-600 dark:text-primary-400" size={20} />
      </motion.button>

      {/* Desktop Sidebar */}
      <motion.div 
        className="hidden lg:flex fixed left-0 top-0 h-full w-72 bg-white dark:bg-dark shadow-xl z-40 flex-col"
        initial={false}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-primary-500 to-accent p-2 rounded-lg">
              <FaPaw className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">PetPal</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">Find your best friend</p>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border-r-4 border-primary-500'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary-600 dark:hover:text-primary-400'
                }`}
              >
                <span className={`${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400 group-hover:text-primary-500'}`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-400 to-accent rounded-full flex items-center justify-center">
                <FaUser className="text-white" size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">Pet Lover</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Welcome back!</p>
              </div>
            </div>
            <DarkModeToggle />
          </div>
          
          <div className="flex space-x-2">
            <button className="flex-1 flex items-center justify-center space-x-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <FaBell size={16} className="text-gray-600 dark:text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">Alerts</span>
            </button>
            <button className="flex items-center justify-center p-2 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <FaCog size={16} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={toggleSidebar}
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            />
            
            {/* Sidebar */}
            <motion.div
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed left-0 top-0 h-full w-80 bg-white dark:bg-dark shadow-xl z-50 lg:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <Link to="/" className="flex items-center space-x-3">
                  <div className="bg-gradient-to-r from-primary-500 to-accent p-2 rounded-lg">
                    <FaPaw className="text-white" size={20} />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-800 dark:text-white">PetPal</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Find your best friend</p>
                  </div>
                </Link>
                <button
                  onClick={toggleSidebar}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <FaTimes className="text-gray-600 dark:text-gray-400" size={20} />
                </button>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={toggleSidebar}
                      className={`flex items-center space-x-3 p-4 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary-600 dark:hover:text-primary-400'
                      }`}
                    >
                      <span className={`${isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'}`}>
                        {item.icon}
                      </span>
                      <span className="font-medium text-lg">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Bottom Section */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-accent rounded-full flex items-center justify-center">
                      <FaUser className="text-white" size={18} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">Pet Lover</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Welcome back!</p>
                    </div>
                  </div>
                  <DarkModeToggle />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
