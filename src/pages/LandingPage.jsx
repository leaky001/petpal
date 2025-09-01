import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaHeart, 
  FaPaw, 
  FaBookOpen, 
  FaUsers, 
  FaStar,
  FaShieldAlt,
  FaHandsHelping,
  FaGift,
  FaPlay,
  FaArrowRight,
  FaCheckCircle,
  FaPhone
} from 'react-icons/fa';

const LandingPage = () => {
  const [typedText, setTypedText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const { scrollY } = useScroll();
  
  const texts = [
    "Find Your Best Friend 🐕",
    "Adopt With Love 💚",
    "Create Memories 🌟",
    "Save a Life Today 🏠"
  ];

  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);

  useEffect(() => {
    const text = texts[currentTextIndex];
    let i = 0;
    
    const typeTimer = setInterval(() => {
      if (i <= text.length) {
        setTypedText(text.slice(0, i));
        i++;
      } else {
        clearInterval(typeTimer);
        setTimeout(() => {
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }, 2000);
      }
    }, 100);

    return () => clearInterval(typeTimer);
  }, [currentTextIndex]);

  const features = [
    {
      icon: <FaHeart className="text-4xl text-red-500" />,
      title: "Find Your Perfect Match",
      description: "Browse through our curated selection of pets looking for loving homes",
      color: "from-red-50 to-pink-50",
      iconBg: "bg-red-100"
    },
    {
      icon: <FaShieldAlt className="text-4xl text-primary-600" />,
      title: "Safe & Verified",
      description: "All pets are health-checked and verified by our veterinary team",
      color: "from-green-50 to-emerald-50",
      iconBg: "bg-green-100"
    },
    {
      icon: <FaHandsHelping className="text-4xl text-blue-500" />,
      title: "Lifetime Support",
      description: "Get ongoing support and advice throughout your pet's life",
      color: "from-blue-50 to-sky-50",
      iconBg: "bg-blue-100"
    },
    {
      icon: <FaUsers className="text-4xl text-purple-500" />,
      title: "Community",
      description: "Join thousands of pet parents in our supportive community",
      color: "from-purple-50 to-indigo-50",
      iconBg: "bg-purple-100"
    }
  ];

  const stats = [
    { number: "2,500+", label: "Happy Pets Adopted", icon: <FaPaw /> },
    { number: "1,800+", label: "Loving Families", icon: <FaHeart /> },
    { number: "99%", label: "Success Rate", icon: <FaStar /> },
    { number: "24/7", label: "Support Available", icon: <FaShieldAlt /> }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "PetPal helped me find my perfect companion. The process was so smooth!",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "Mike Chen",
      text: "Amazing experience! My rescue dog is now the happiest member of our family.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      rating: 5
    },
    {
      name: "Emily Davis",
      text: "The support team was incredible. They guided us through every step.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 dark:from-dark dark:to-gray-900 overflow-hidden">
      {/* Floating Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 left-10 text-green-200 dark:text-green-800"
        >
          <FaPaw size={60} />
        </motion.div>
        <motion.div
          style={{ y: y2 }}
          className="absolute top-40 right-20 text-green-100 dark:text-green-900"
        >
          <FaHeart size={40} />
        </motion.div>
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute bottom-20 left-20 text-green-100 dark:text-green-900"
        >
          <FaPaw size={80} />
        </motion.div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center bg-primary-100 dark:bg-primary-900 px-4 py-2 rounded-full mb-6"
            >
              <FaStar className="text-primary-600 mr-2" />
              <span className="text-primary-700 dark:text-primary-300 font-medium">
                #1 Pet Adoption Platform
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-gray-800 dark:text-white">Welcome to </span>
              <span className="bg-gradient-to-r from-primary-600 to-accent bg-clip-text text-transparent">
                PetPal
              </span>
            </h1>

            <motion.div
              className="text-2xl md:text-3xl font-semibold text-primary-600 dark:text-primary-400 mb-6 h-12"
              key={currentTextIndex}
            >
              {typedText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-primary-500"
              >
                |
              </motion.span>
            </motion.div>

            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
              Connect loving families with wonderful pets. Our platform makes adoption 
              simple, safe, and joyful for everyone involved. Join thousands of happy families!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/adopt"
                  className="inline-flex items-center bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <FaHeart className="mr-2 group-hover:animate-pulse" />
                  Adopt a Pet
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/tips"
                  className="inline-flex items-center border-2 border-primary-500 text-primary-600 dark:text-primary-400 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-50 dark:hover:bg-primary-900 transition-all duration-300"
                >
                  <FaPlay className="mr-2" />
                  Learn More
                </Link>
              </motion.div>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="grid grid-cols-3 gap-6 mt-12"
            >
              {stats.slice(0, 3).map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-primary-600 dark:text-primary-400">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image/Animation */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Hero Image Container */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="bg-gradient-to-br from-primary-400 to-accent p-8 rounded-3xl shadow-2xl"
              >
                <div className="text-center text-white">
                  <div className="text-8xl mb-4">🐕‍🦺</div>
                  <h3 className="text-2xl font-bold mb-2">Find Your Furry Friend</h3>
                  <p className="text-primary-100">Join thousands of happy adoptions</p>
                </div>
              </motion.div>

              {/* Floating Cards */}
              <motion.div
                animate={{ 
                  rotate: [0, 5, 0],
                  y: [0, -10, 0]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute -top-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <FaCheckCircle className="text-green-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-800 dark:text-white">Verified</div>
                    <div className="text-xs text-gray-500">Health checked</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ 
                  rotate: [0, -5, 0],
                  y: [0, -15, 0]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-6 -right-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                    <FaHeart className="text-red-500" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-800 dark:text-white">2,500+</div>
                    <div className="text-xs text-gray-500">Adopted</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white dark:bg-gray-800 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
              Why Choose <span className="text-primary-600">PetPal</span>?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We're committed to making pet adoption accessible, safe, and joyful for everyone.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
                }}
                className={`p-8 rounded-2xl bg-gradient-to-br ${feature.color} dark:from-gray-700 dark:to-gray-600 border border-gray-100 dark:border-gray-600 cursor-pointer group`}
              >
                <div className={`w-16 h-16 ${feature.iconBg} dark:bg-gray-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
              Happy Pet Parents
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              See what our community says about their adoption experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 mr-1" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-800 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Pet Parent
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-600 to-accent relative overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute top-10 left-10 text-white/10"
          >
            <FaPaw size={100} />
          </motion.div>
          <motion.div
            animate={{ 
              rotate: -360,
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 15, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="absolute bottom-10 right-10 text-white/10"
          >
            <FaHeart size={80} />
          </motion.div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="inline-block mb-6"
            >
              <FaGift className="text-6xl text-white" />
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Pet Journey?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join our community and discover the unconditional love of a furry companion. 
              Your perfect match is waiting for you!
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/adopt"
                  className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <FaHeart className="mr-2 group-hover:animate-pulse" />
                  Start Adopting
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-primary-600 transition-all duration-300"
                >
                  <FaPhone className="mr-2" />
                  Get in Touch
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
