import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import Button from '@/components/common/Button';

const Cart = () => {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, getTotals } = useCartStore();
  const { subtotal, tax, shipping, total } = getTotals();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-16">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="h-10 w-10 text-gray-300" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-8 max-w-sm text-center">
          Looks like you haven't added anything to your cart yet. Discover our latest products and collections.
        </p>
        <Link to="/shop">
          <Button size="lg">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="border-b border-gray-200 pb-4 mb-6 hidden md:grid grid-cols-12 gap-4 text-sm font-medium text-gray-500 uppercase tracking-wider">
            <div className="col-span-6">Product</div>
            <div className="col-span-3 text-center">Quantity</div>
            <div className="col-span-3 text-right">Total</div>
          </div>
          
          <ul className="space-y-6 md:space-y-0 md:divide-y md:divide-gray-200">
            {items.map((item, index) => (
              <li key={`${item.product.id}-${index}`} className="flex flex-col md:grid md:grid-cols-12 gap-4 md:items-center py-6">
                
                {/* Product Info */}
                <div className="col-span-6 flex gap-4">
                  <div className="w-24 h-32 bg-gray-100 flex-shrink-0 overflow-hidden">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col flex-1 justify-center">
                    <Link to={`/product/${item.product.slug}`} className="text-base font-medium text-gray-900 hover:underline mb-1">
                      {item.product.name}
                    </Link>
                    {item.variant && (
                      <p className="text-sm text-gray-500 mb-2">
                        {item.variant.color && `Color: ${item.variant.color}`}
                        {item.variant.color && item.variant.size && ' | '}
                        {item.variant.size && `Size: ${item.variant.size}`}
                      </p>
                    )}
                    <span className="text-sm font-medium text-gray-900 md:hidden">
                      ${item.product.price.toFixed(2)}
                    </span>
                    <button 
                      onClick={() => removeItem(item.product.id, item.variant)}
                      className="text-sm text-red-500 hover:text-red-700 w-fit flex items-center gap-1 mt-auto pt-2"
                    >
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="col-span-3 flex md:justify-center items-center">
                  <div className="flex items-center border border-gray-300 w-28 h-10">
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.variant)}
                      className="w-8 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-medium text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.variant)}
                      className="w-8 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Item Total */}
                <div className="col-span-3 text-right hidden md:block">
                  <span className="text-base font-medium text-gray-900">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-gray-50 p-6 md:p-8 rounded-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-gray-900">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Estimated Tax</span>
                <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="border-t border-gray-200 pt-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
              </div>
            </div>
            
            <Button 
              size="lg" 
              className="w-full flex items-center justify-center gap-2"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Button>
            
            <div className="mt-6 text-center">
              <Link to="/shop" className="text-sm font-medium text-gray-500 hover:text-black underline">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
