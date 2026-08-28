import React, { useState, useMemo } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { Filter, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { products, categories } from '@/data/products';
import Button from '@/components/common/Button';
import { cn } from '@/utils/utils';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { slug } = useParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  const filterQuery = searchParams.get('filter');
  const categoryQuery = slug || searchParams.get('category');
  const sortQuery = searchParams.get('sort') || 'featured';
  
  const filteredProducts = useMemo(() => {
    let result = [...products];
    
    if (filterQuery === 'new') {
      result = result.filter(p => p.newArrival);
    }
    if (filterQuery === 'bestsellers') {
      result = result.filter(p => p.bestseller);
    }
    if (categoryQuery) {
      result = result.filter(p => p.category === categoryQuery);
    }
    
    // Sorting
    if (sortQuery === 'newest') {
      // Mocking newest by sorting by id descending
      result.sort((a, b) => parseInt(b.id) - parseInt(a.id)); 
    } else if (sortQuery === 'price-low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortQuery === 'price-high-to-low') {
      result.sort((a, b) => b.price - a.price);
    }
    
    return result;
  }, [filterQuery, categoryQuery, sortQuery, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            {categoryQuery ? categories.find(c => c.slug === categoryQuery)?.name || 'Category' : 'All Products'}
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Showing {filteredProducts.length} results
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            className="md:hidden flex items-center gap-2"
            onClick={() => setIsFilterOpen(true)}
          >
            <Filter className="h-4 w-4" /> Filters
          </Button>
          
          <select 
            className="border border-gray-300 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
            value={sortQuery}
            onChange={(e) => {
              const newParams = new URLSearchParams(searchParams);
              newParams.set('sort', e.target.value);
              setSearchParams(newParams);
            }}
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low-to-high">Price: Low to High</option>
            <option value="price-high-to-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-8">
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 text-gray-900">Categories</h3>
              <ul className="space-y-3">
                <li>
                  <Link 
                    to="/shop"
                    className={cn("block text-sm transition-colors hover:text-black", !categoryQuery ? "text-black font-medium" : "text-gray-500")}
                  >
                    All Products
                  </Link>
                </li>
                {categories.map(cat => (
                  <li key={cat.id}>
                    <Link 
                      to={`/category/${cat.slug}`}
                      className={cn("block text-sm transition-colors hover:text-black", categoryQuery === cat.slug ? "text-black font-medium" : "text-gray-500")}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 text-gray-900">Filters</h3>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => setSearchParams({ filter: 'new' })}
                    className={cn("text-sm transition-colors hover:text-black", filterQuery === 'new' ? "text-black font-medium" : "text-gray-500")}
                  >
                    New Arrivals
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => setSearchParams({ filter: 'bestsellers' })}
                    className={cn("text-sm transition-colors hover:text-black", filterQuery === 'bestsellers' ? "text-black font-medium" : "text-gray-500")}
                  >
                    Best Sellers
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <SlidersHorizontal className="h-12 w-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-500 max-w-sm mb-6">We couldn't find any products matching your current filters. Try removing some filters or searching for something else.</p>
              <Button onClick={() => setSearchParams({})}>Clear All Filters</Button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <div className={cn("fixed inset-0 z-50 bg-black/50 transition-opacity md:hidden", isFilterOpen ? "opacity-100" : "opacity-0 pointer-events-none")}>
        <div className={cn("absolute right-0 top-0 h-full w-4/5 max-w-xs bg-white shadow-xl transition-transform duration-300 ease-in-out p-6 overflow-y-auto", isFilterOpen ? "translate-x-0" : "translate-x-full")}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-bold text-gray-900">Filters</h2>
            <button onClick={() => setIsFilterOpen(false)} className="p-2 -mr-2 text-gray-500 hover:text-black">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          {/* Mobile Filter Content - Same as desktop for simplicity */}
          <div className="space-y-8">
             <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 text-gray-900">Categories</h3>
              <ul className="space-y-4">
                <li>
                  <Link 
                    to="/shop"
                    onClick={() => setIsFilterOpen(false)}
                    className={cn("block text-base transition-colors hover:text-black", !categoryQuery ? "text-black font-medium" : "text-gray-500")}
                  >
                    All Products
                  </Link>
                </li>
                {categories.map(cat => (
                  <li key={cat.id}>
                    <Link 
                      to={`/category/${cat.slug}`}
                      onClick={() => setIsFilterOpen(false)}
                      className={cn("block text-base transition-colors hover:text-black", categoryQuery === cat.slug ? "text-black font-medium" : "text-gray-500")}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
