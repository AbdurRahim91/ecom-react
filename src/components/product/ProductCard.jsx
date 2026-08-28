import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

const ProductCard = ({ product }) => {
  const addItem = useCartStore(state => state.addItem);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, 1, product.colors?.[0] ? { color: product.colors[0], size: product.sizes?.[0] } : null);
    // Could trigger a toast notification here
  };

  return (
    <div className="group relative flex flex-col bg-white">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.newArrival && (
          <span className="bg-white text-black px-2 py-1 text-xs font-bold uppercase tracking-wider shadow-sm">
            New
          </span>
        )}
        {product.compareAtPrice && (
          <span className="bg-red-600 text-white px-2 py-1 text-xs font-bold uppercase tracking-wider shadow-sm">
            Sale
          </span>
        )}
      </div>

      {/* Image Container */}
      <Link to={`/product/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            className="absolute h-full w-full object-cover object-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        
        {/* Quick Actions overlay (Desktop) */}
        <div className="absolute bottom-0 w-full p-4 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 bg-black/90 text-white py-3 px-4 text-sm font-medium backdrop-blur-sm hover:bg-black transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            Quick Add
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-4 flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm text-gray-500 mb-1">{product.brand}</h3>
            <Link to={`/product/${product.slug}`} className="text-base font-medium text-gray-900 hover:underline">
              {product.name}
            </Link>
          </div>
          <button className="text-gray-400 hover:text-red-500 transition-colors p-1">
            <Heart className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-1 mt-1">
          <div className="flex text-yellow-400">
            <Star className="h-4 w-4 fill-current" />
          </div>
          <span className="text-sm text-gray-500">{product.rating} ({product.reviewCount})</span>
        </div>

        <div className="mt-1 flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          {product.compareAtPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${product.compareAtPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
