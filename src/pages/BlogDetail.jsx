import React from 'react';

const BlogDetail = ({ blog, onClose }) => {
  if (!blog) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-dark p-6 rounded-xl max-w-xl w-full relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl text-red-500 font-bold"
        >
          ×
        </button>
        <img src={blog.image} alt={blog.title} className="rounded-lg mb-4" />
        <h2 className="text-2xl font-bold mb-2">{blog.title}</h2>
        <p className="text-gray-700 dark:text-gray-300">{blog.fullText || blog.description}</p>
      </div>
    </div>
  );
};

export default BlogDetail;
