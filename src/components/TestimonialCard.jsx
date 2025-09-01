import React from 'react';

const TestimonialCard = ({ user }) => {
  return (
    <div className="bg-white dark:bg-dark shadow rounded-xl p-4">
      <p className="italic">“{user.message}”</p>
      <div className="flex items-center gap-3 mt-4">
        <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full object-cover" />
        <div>
          <h5 className="font-semibold">{user.name}</h5>
          <span className="text-sm text-gray-500">{user.role}</span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
