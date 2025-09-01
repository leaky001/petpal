import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaHeartBroken, FaPaw } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext';
import PetCard from '../components/PetCard';

const FavoritesPage = () => {
  const { favorites } = useFavorites();

  return (
    <div className="min-h-screen bg-light dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center bg-red-100 dark:bg-red-900 px-4 py-2 rounded-full mb-6">
            <FaHeart className="text-red-500 mr-2" />
            <span className="text-red-700 dark:text-red-300 font-medium">
              Your Favorite Pets
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Saved Pets 💖
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Keep track of the pets that captured your heart. Your favorites are saved here for easy access.
          </p>
        </motion.div>

        {/* Favorites Grid or Empty State */}
        {favorites.length > 0 ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <p className="text-gray-600 dark:text-gray-400 text-center">
                You have <span className="font-semibold text-primary-600">{favorites.length}</span> favorite pet{favorites.length !== 1 ? 's' : ''}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {favorites.map((pet, index) => (
                <motion.div
                  key={pet.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <PetCard pet={pet} />
                </motion.div>
              ))}
            </motion.div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center py-20"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="text-8xl mb-8"
            >
              <FaHeartBroken className="text-gray-300 dark:text-gray-600 mx-auto" />
            </motion.div>
            
            <h3 className="text-2xl font-bold text-gray-600 dark:text-gray-400 mb-4">
              No Favorites Yet
            </h3>
            <p className="text-gray-500 dark:text-gray-500 mb-8 max-w-md mx-auto">
              Start exploring our adorable pets and click the heart icon to add them to your favorites!
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/adopt"
                className="inline-flex items-center bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <FaPaw className="mr-2 group-hover:animate-bounce" />
                Explore Pets
              </Link>
            </motion.div>
          </motion.div>
        )}

        {/* Quick Actions */}
        {favorites.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                Ready to Meet Them?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Contact us to arrange a visit or get more information about your favorite pets.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/contact"
                    className="inline-flex items-center bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Schedule a Visit
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    to="/adopt"
                    className="inline-flex items-center border-2 border-primary-500 text-primary-600 dark:text-primary-400 px-6 py-3 rounded-xl font-semibold hover:bg-primary-50 dark:hover:bg-primary-900 transition-all duration-300"
                  >
                    Find More Pets
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
