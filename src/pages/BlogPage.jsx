import React from 'react';
import BlogCard from '../components/BlogCard';

const blogs = [
  { title: 'Feeding Your Puppy', description: 'Proper nutrition for growing dogs.', image: '/assets/images/blog1.jpg' },
  { title: 'Grooming Basics', description: 'Tips to keep your pet clean and fresh.', image: '/assets/images/blog2.jpg' },
];

const BlogPage = () => {
  return (
    <section className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Pet Blog 📰</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {blogs.map((blog, index) => (
          <BlogCard key={index} blog={blog} />
        ))}
      </div>
    </section>
  );
};

export default BlogPage;
