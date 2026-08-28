import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '@/data/products';

const Categories = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="mb-10 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
          All Categories
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Browse our collection of premium essentials carefully curated across all our departments.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <Link 
            key={category.id} 
            to={`/category/${category.slug}`} 
            className="group relative h-96 overflow-hidden bg-gray-100 flex items-end justify-center pb-8 shadow-sm hover:shadow-md transition-shadow"
          >
            <img 
              src={`https://picsum.photos/seed/${category.slug}/800/1000`}
              alt={category.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
            <div className="relative z-10 bg-white/95 px-8 py-4 min-w-[200px] text-center transform transition-transform duration-300 group-hover:-translate-y-2">
              <h2 className="text-xl font-bold text-gray-900 mb-1">{category.name}</h2>
              <span className="text-sm font-medium text-gray-500 group-hover:text-black transition-colors">Shop Now</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
