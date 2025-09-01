import React from 'react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-5xl font-bold text-error">404</h1>
      <p className="mt-4 text-lg">Oops! The page you're looking for doesn't exist.</p>
      <a href="/" className="mt-6 text-primary underline">Go back home</a>
    </div>
  );
};

export default NotFound;
