import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import Sidebar from './components/common/Sidebar';
import Footer from './components/common/Footer';
import { ThemeProvider } from './theme';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { NotificationProvider } from './contexts/NotificationContext';

const App = () => {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <FavoritesProvider>
          <Router>
            <div className="flex min-h-screen bg-light dark:bg-dark">
              <Sidebar />
              <div className="flex flex-col flex-1 lg:ml-72">
                <main className="flex-grow">
                  <AppRoutes />
                </main>
                <Footer />
              </div>
            </div>
          </Router>
        </FavoritesProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
};

export default App;
