import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import Button from '@/components/common/Button';

const Wishlist = () => {
  const { items, removeItem } = useWishlistStore();
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (product) => {
    addItem(product, 1, product.colors?.[0] ? { color: product.colors[0], size: product.sizes?.[0] } : null);
    removeItem(product.id);
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-16">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <Heart className="h-10 w-10 text-gray-300" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">Your wishlist is empty</h1>
        <p className="text-gray-500 mb-8 max-w-sm text-center">
          Save items you love to your wishlist. Review them anytime and easily move them to your cart.
        </p>
        <Link to="/shop">
          <Button size="lg">Explore Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="h-8 w-8 text-black fill-black" />
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Your Wishlist</h1>
        <span className="bg-gray-100 text-gray-800 text-sm font-medium px-2.5 py-0.5 rounded-full ml-2">
          {items.length} items
        </span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {items.map((product) => (
          <div key={product.id} className="group relative flex flex-col bg-white border border-gray-200 p-4 rounded-sm hover:shadow-md transition-shadow">
            <button 
              onClick={() => removeItem(product.id)}
              className="absolute top-2 right-2 z-10 p-2 text-gray-400 hover:text-red-500 transition-colors bg-white rounded-full shadow-sm"
              aria-label="Remove from wishlist"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            
            <Link to={`/product/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-gray-100 mb-4 rounded-sm">
              <img
                src={product.images[0]}
                alt={product.name}
                className="absolute h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <div className="flex flex-col flex-1">
              <h3 className="text-xs text-gray-500 mb-1">{product.brand}</h3>
              <Link to={`/product/${product.slug}`} className="text-base font-medium text-gray-900 hover:underline mb-2 line-clamp-2 flex-1">
                {product.name}
              </Link>
              
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-semibold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    ${product.compareAtPrice.toFixed(2)}
                  </span>
                )}
              </div>
              
              <Button 
                onClick={() => handleAddToCart(product)}
                className="w-full flex items-center justify-center gap-2"
              >
                <ShoppingBag className="h-4 w-4" /> Move to Cart
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
