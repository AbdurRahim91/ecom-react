import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Heart, User, Menu, X, Diamond } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { cn } from '@/utils/utils';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const cartItemCount = useCartStore((state) => state.getItemCount());
  const wishlistItems = useWishlistStore((state) => state.items);

  const navLinks = [
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'New Arrivals', path: '/shop?filter=new' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="text-gray-900 p-2 -ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="sr-only">Open menu</span>
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Logo */}
        <div className="flex flex-1 items-center justify-center lg:justify-start">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tighter text-black">
            <Diamond className="h-6 w-6 fill-black" />
            <span>LUMINA</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:gap-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-medium text-gray-700 transition-colors hover:text-black"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex flex-1 items-center justify-end gap-x-4 lg:gap-x-6">
          <Link to="/search" className="text-gray-700 hover:text-black p-2">
            <span className="sr-only">Search</span>
            <Search className="h-5 w-5" />
          </Link>
          <Link to="/account" className="hidden lg:block text-gray-700 hover:text-black p-2">
            <span className="sr-only">Account</span>
            <User className="h-5 w-5" />
          </Link>
          <Link to="/wishlist" className="hidden lg:flex group items-center p-2 relative">
            <span className="sr-only">Wishlist</span>
            <Heart className="h-5 w-5 text-gray-700 group-hover:text-black" />
            {wishlistItems.length > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-black rounded-full">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="group flex items-center p-2 relative">
            <ShoppingCart className="h-5 w-5 text-gray-700 group-hover:text-black" />
            <span className="sr-only">Cart</span>
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-black rounded-full">
                {cartItemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu (simplified for now) */}
      <div className={cn("lg:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-200 transition-all duration-300 ease-in-out", isMobileMenuOpen ? "opacity-100 visible h-auto pb-4 shadow-lg" : "opacity-0 invisible h-0 overflow-hidden")}>
        <div className="space-y-1 px-4 pt-2 pb-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="border-t border-gray-200 mt-4 pt-4 flex flex-col gap-2">
            <Link to="/account" className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50">
              <User className="h-5 w-5 text-gray-500" /> My Account
            </Link>
            <Link to="/wishlist" className="flex items-center gap-3 px-3 py-2 text-base font-medium text-gray-900 hover:bg-gray-50">
              <Heart className="h-5 w-5 text-gray-500" /> Wishlist
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
