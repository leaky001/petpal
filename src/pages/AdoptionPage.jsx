import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaFilter, FaHeart, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import PetCard from '../components/PetCard';

const mockPets = [
  {
    id: 1,
    name: 'Buddy',
    breed: 'Golden Retriever',
    age: '2 years',
    gender: 'Male',
    size: 'Large',
    location: 'New York, NY',
    description: 'Friendly and energetic Golden Retriever who loves playing fetch and going for walks.',
    image: '/src/assets/images/hero-dog-cat.svg',
    isAvailable: true,
    specialNeeds: false,
    goodWith: ['children', 'dogs', 'cats']
  },
  {
    id: 2,
    name: 'Mittens',
    breed: 'Persian Cat',
    age: '1 year',
    gender: 'Female',
    size: 'Small',
    location: 'Los Angeles, CA',
    description: 'Gentle Persian cat who enjoys quiet time and gentle petting.',
    image: '/src/assets/images/hero-dog-cat.svg',
    isAvailable: true,
    specialNeeds: false,
    goodWith: ['children', 'cats']
  },
  {
    id: 3,
    name: 'Max',
    breed: 'German Shepherd',
    age: '3 years',
    gender: 'Male',
    size: 'Large',
    location: 'Chicago, IL',
    description: 'Loyal and protective German Shepherd, great for active families.',
    image: '/src/assets/images/hero-dog-cat.svg',
    isAvailable: true,
    specialNeeds: false,
    goodWith: ['children', 'dogs']
  },
  {
    id: 4,
    name: 'Luna',
    breed: 'Siamese Cat',
    age: '6 months',
    gender: 'Female',
    size: 'Small',
    location: 'Miami, FL',
    description: 'Playful Siamese kitten who loves interactive toys and climbing.',
    image: '/src/assets/images/hero-dog-cat.svg',
    isAvailable: true,
    specialNeeds: false,
    goodWith: ['children', 'cats', 'dogs']
  }
];

const AdoptionPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedAge, setSelectedAge] = useState('all');

  const filteredPets = useMemo(() => {
    return mockPets.filter(pet => {
      const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecies = selectedSpecies === 'all' || 
                           (selectedSpecies === 'dog' && pet.breed.toLowerCase().includes('dog')) ||
                           (selectedSpecies === 'cat' && pet.breed.toLowerCase().includes('cat'));
      const matchesSize = selectedSize === 'all' || pet.size === selectedSize;
      const matchesAge = selectedAge === 'all' || pet.age === selectedAge;
      
      return matchesSearch && matchesSpecies && matchesSize && matchesAge;
    });
  }, [searchTerm, selectedSpecies, selectedSize, selectedAge]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSpecies('all');
    setSelectedSize('all');
    setSelectedAge('all');
  };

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
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Meet Your New Best Friend 🐾
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Browse through our carefully selected pets looking for loving homes. 
            Each one has been evaluated for health and temperament.
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-8"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            {/* Search */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Search Pets
              </label>
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or breed..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            {/* Species Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Species
              </label>
              <select
                value={selectedSpecies}
                onChange={(e) => setSelectedSpecies(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All</option>
                <option value="dog">Dogs</option>
                <option value="cat">Cats</option>
              </select>
            </div>

            {/* Size Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Size
              </label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All Sizes</option>
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
              </select>
            </div>

            {/* Age Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Age
              </label>
              <select
                value={selectedAge}
                onChange={(e) => setSelectedAge(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All Ages</option>
                <option value="6 months">6 months</option>
                <option value="1 year">1 year</option>
                <option value="2 years">2 years</option>
                <option value="3 years">3 years</option>
              </select>
            </div>
          </div>

          {/* Clear Filters */}
          <div className="mt-4 flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {filteredPets.length} pet{filteredPets.length !== 1 ? 's' : ''} found
            </span>
            <button
              onClick={clearFilters}
              className="text-primary hover:text-secondary text-sm font-medium transition-colors"
            >
              Clear all filters
            </button>
          </div>
        </motion.div>

        {/* Pets Grid */}
        {filteredPets.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredPets.map((pet, index) => (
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
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🐾</div>
            <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
              No pets found
            </h3>
            <p className="text-gray-500 dark:text-gray-500">
              Try adjusting your search criteria or filters
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 text-primary hover:text-secondary font-medium transition-colors"
            >
              Clear filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdoptionPage;
