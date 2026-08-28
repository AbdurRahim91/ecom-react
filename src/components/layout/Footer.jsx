import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, MessageCircle, Camera, Video, Diamond } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    shop: [
      { name: 'All Products', path: '/shop' },
      { name: 'New Arrivals', path: '/shop?filter=new' },
      { name: 'Best Sellers', path: '/shop?filter=bestsellers' },
      { name: 'Categories', path: '/categories' },
    ],
    support: [
      { name: 'Help Center', path: '#' },
      { name: 'Track Order', path: '#' },
      { name: 'Returns & Refunds', path: '#' },
      { name: 'Contact Us', path: '#' },
    ],
    company: [
      { name: 'About Us', path: '#' },
      { name: 'Careers', path: '#' },
      { name: 'Terms of Service', path: '#' },
      { name: 'Privacy Policy', path: '#' },
    ],
  };

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold tracking-tighter text-white inline-block mb-6">
              <Diamond className="h-6 w-6 fill-white" />
              <span>LUMINA</span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-6">
              Discover premium products that elevate your everyday life. Quality craftsmanship meets modern design.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Globe className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><MessageCircle className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Camera className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Video className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 text-white">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 text-white">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase mb-4 text-white">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-400 flex flex-col md:flex-row items-center gap-2 text-center md:text-left">
            <span>&copy; {new Date().getFullYear()} Lumina Commerce. All rights reserved.</span>
            <span className="hidden md:inline">|</span>
            <span>
              Developed by <a href="https://rahimbd.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline transition-colors">Rahim</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
