import React from 'react';

const BlogCard = ({ blog }) => {
  return (
    <div className="bg-white dark:bg-dark rounded-xl shadow-md hover:shadow-lg transition p-4">
      <img src={blog.image} alt={blog.title} className="rounded-md h-40 w-full object-cover mb-3" />
      <h3 className="text-lg font-semibold">{blog.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400">{blog.description}</p>
      <button className="mt-2 text-primary underline">Read More</button>
    </div>
  );
};

export default BlogCard;
