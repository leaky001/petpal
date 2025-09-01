import React from 'react';
import { FaPaw } from 'react-icons/fa';

const TipCard = ({ tip }) => {
  return (
    <div className="bg-white dark:bg-dark p-4 shadow rounded-xl text-center">
      <div className="text-3xl text-accent mb-2">
        <FaPaw />
      </div>
      <h4 className="font-bold">{tip.title}</h4>
      <p className="text-sm text-gray-600 dark:text-gray-400">{tip.description}</p>
    </div>
  );
};

export default TipCard;
