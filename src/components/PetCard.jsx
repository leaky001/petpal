import React from 'react';
import { FaHeart, FaMapMarkerAlt, FaCalendarAlt, FaVenusMars, FaRuler, FaShare, FaEye } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useFavorites } from '../contexts/FavoritesContext';
import { useNotifications } from '../contexts/NotificationContext';

const PetCard = ({ pet }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { showSuccess, showInfo } = useNotifications();
  const isLiked = isFavorite(pet.id);

  const getSpeciesIcon = (breed) => {
    return breed.toLowerCase().includes('cat') ? '🐱' : '🐕';
  };

  const getSizeColor = (size) => {
    switch (size) {
      case 'Small': return 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Large': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const wasFavorite = isLiked;
    toggleFavorite(pet);
    
    if (wasFavorite) {
      showInfo('Removed from favorites', `${pet.name} was removed from your favorites`);
    } else {
      showSuccess('Added to favorites!', `${pet.name} was added to your favorites 💖`);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700 group"
    >
      {/* Image Section */}
      <div className="relative overflow-hidden">
        <motion.img 
          src={pet.image} 
          alt={pet.name} 
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Top Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col space-y-2">
          <motion.button
            onClick={handleFavoriteClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`p-2 rounded-full shadow-lg transition-all duration-300 ${
              isLiked 
                ? 'bg-red-500 text-white' 
                : 'bg-white dark:bg-gray-800 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-gray-700'
            }`}
          >
            <FaHeart className={`${isLiked ? 'animate-pulse' : ''}`} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg hover:bg-primary-50 dark:hover:bg-gray-700 transition-colors"
          >
            <FaShare className="text-gray-400 hover:text-primary-600 transition-colors" />
          </motion.button>
        </div>

        {/* Species Badge */}
        <div className="absolute top-3 left-3">
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="text-3xl drop-shadow-lg"
          >
            {getSpeciesIcon(pet.breed)}
          </motion.div>
        </div>

        {/* Available Badge */}
        {pet.isAvailable && (
          <div className="absolute bottom-3 left-3">
            <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
              Available
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4">
        {/* Name and Breed */}
        <div className="mb-3">
          <h3 className="text-xl font-bold text-dark dark:text-white mb-1">{pet.name}</h3>
          <p className="text-gray-600 dark:text-gray-300 font-medium">{pet.breed}</p>
        </div>

        {/* Pet Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <FaCalendarAlt className="mr-2 text-primary" />
            <span>{pet.age}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <FaVenusMars className="mr-2 text-primary" />
            <span>{pet.gender}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <FaRuler className="mr-2 text-primary" />
            <span>{pet.size}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <FaMapMarkerAlt className="mr-2 text-primary" />
            <span>{pet.location}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {pet.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSizeColor(pet.size)}`}>
            {pet.size}
          </span>
          {pet.goodWith.map((item, index) => (
            <span 
              key={index}
              className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
            >
              Good with {item}
            </span>
          ))}
          {pet.specialNeeds && (
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
              Special Needs
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 px-4 rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 font-semibold flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
          >
            <FaEye size={16} />
            <span>View Details</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gradient-to-r from-accent to-primary-500 text-white py-3 px-6 rounded-xl hover:from-primary-500 hover:to-accent transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
          >
            <FaHeart size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PetCard;
