import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaUsers, FaHandshake, FaLeaf, FaAward, FaGlobe } from 'react-icons/fa';

const AboutPage = () => {
  const values = [
    {
      icon: <FaHeart className="text-4xl text-red-500" />,
      title: "Compassion",
      description: "We treat every pet with love, care, and respect, ensuring they find their forever homes."
    },
    {
      icon: <FaUsers className="text-4xl text-blue-500" />,
      title: "Community",
      description: "Building a supportive network of pet lovers and responsible pet owners."
    },
    {
      icon: <FaHandshake className="text-4xl text-green-500" />,
      title: "Trust",
      description: "Transparent processes and honest communication with all our partners and adopters."
    },
    {
      icon: <FaLeaf className="text-4xl text-emerald-500" />,
      title: "Sustainability",
      description: "Promoting responsible pet ownership and environmental consciousness."
    }
  ];

  const stats = [
    { number: "500+", label: "Pets Adopted" },
    { number: "50+", label: "Partner Shelters" },
    { number: "1000+", label: "Happy Families" },
    { number: "5+", label: "Years of Service" }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "/src/assets/images/team1.jpg",
      bio: "Passionate animal lover with 15+ years in animal welfare."
    },
    {
      name: "Dr. Michael Chen",
      role: "Head Veterinarian",
      image: "/src/assets/images/team1.jpg",
      bio: "Licensed veterinarian specializing in pet health and wellness."
    },
    {
      name: "Emily Rodriguez",
      role: "Adoption Coordinator",
      image: "/src/assets/images/team1.jpg",
      bio: "Expert in matching pets with their perfect families."
    }
  ];

  return (
    <div className="min-h-screen bg-light dark:bg-dark">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6">
            About PetPal 🐾
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to connect loving families with wonderful pets, 
            making the adoption process simple, transparent, and joyful for everyone involved.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  At PetPal, we believe every pet deserves a loving home. Our mission is to 
                  revolutionize the pet adoption process by creating a seamless, trustworthy 
                  platform that connects adoptable pets with caring families.
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  We work closely with shelters, rescue organizations, and veterinarians to 
                  ensure every pet is healthy, happy, and ready for their new family.
                </p>
              </div>
              <div className="text-center">
                <div className="text-8xl mb-4">🏠</div>
                <h3 className="text-xl font-semibold text-primary mb-2">
                  Every Pet Deserves a Home
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Join us in making this vision a reality
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Values Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              These principles guide everything we do and shape how we serve our community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-dark dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Our Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl md:text-4xl font-bold mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/80">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Team Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Dedicated professionals passionate about animal welfare and helping families find their perfect pets.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-dark dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-primary font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-lg">
            <FaAward className="text-6xl text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-6">
              Join Our Mission
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Whether you're looking to adopt, volunteer, or support our cause, 
              there are many ways to get involved and make a difference.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-primary text-white px-8 py-4 rounded-xl hover:bg-secondary transition-colors font-semibold text-lg">
                Adopt a Pet
              </button>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-xl hover:bg-primary hover:text-white transition-colors font-semibold text-lg">
                Get Involved
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutPage;
