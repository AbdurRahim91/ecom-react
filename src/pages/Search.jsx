import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import { products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [searchInput, setSearchInput] = useState(queryParam);

  // Keep input in sync with URL if user navigates back/forward
  useEffect(() => {
    setSearchInput(queryParam);
  }, [queryParam]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchParams({ q: searchInput.trim() });
    } else {
      setSearchParams({});
    }
  };

  const searchResults = useMemo(() => {
    if (!queryParam) return [];
    
    const lowerQuery = queryParam.toLowerCase();
    return products.filter(product => {
      return (
        product.name.toLowerCase().includes(lowerQuery) ||
        product.brand.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery) ||
        product.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      );
    });
  }, [queryParam, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 min-h-[70vh]">
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-6">
          Search Products
        </h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-black focus:border-black sm:text-sm transition-colors"
              placeholder="Search for products, brands, or categories..."
            />
          </div>
          <Button type="submit" className="px-8">
            Search
          </Button>
        </form>
      </div>

      {queryParam && (
        <div className="mb-8 flex justify-between items-end border-b border-gray-200 pb-4">
          <h2 className="text-xl font-medium text-gray-900">
            Search results for "{queryParam}"
          </h2>
          <span className="text-sm text-gray-500">
            {searchResults.length} {searchResults.length === 1 ? 'result' : 'results'} found
          </span>
        </div>
      )}

      {!queryParam ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-gray-50 rounded-sm border border-gray-200 border-dashed">
          <SearchIcon className="h-12 w-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">What are you looking for?</h3>
          <p className="text-gray-500 max-w-sm mb-6">Enter a keyword above to search through our entire catalog of premium products.</p>
        </div>
      ) : searchResults.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {searchResults.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-gray-50 rounded-sm border border-gray-200 border-dashed animate-in fade-in">
          <SlidersHorizontal className="h-12 w-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
          <p className="text-gray-500 max-w-sm mb-6">We couldn't find any products matching "{queryParam}". Try checking your spelling or using less specific terms.</p>
          <Button variant="outline" onClick={() => setSearchParams({})}>Clear Search</Button>
        </div>
      )}
    </div>
  );
};

export default Search;
