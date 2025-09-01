import React from 'react';
import { Routes, Route } from 'react-router-dom';

import LandingPage from '../pages/LandingPage';
import AdoptionPage from '../pages/AdoptionPage';
import CareTipsPage from '../pages/CareTipsPage';
import BlogPage from '../pages/BlogPage';
import AboutPage from '../pages/AboutPage';
import ContactPage from '../pages/ContactPage';
import FavoritesPage from '../pages/FavoritesPage';
import NotFound from '../pages/NotFound';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/adopt" element={<AdoptionPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
      <Route path="/tips" element={<CareTipsPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
