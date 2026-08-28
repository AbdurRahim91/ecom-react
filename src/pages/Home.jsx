import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { products, categories } from '@/data/products';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured).slice(0, 4);
  const bestSellers = products.filter(p => p.bestseller).slice(0, 4);
  const newArrivals = products.filter(p => p.newArrival).slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Announcement Bar */}
      <div className="bg-black text-white text-xs font-medium text-center py-2 px-4">
        <p>Free shipping on all orders over $100. Shop Now.</p>
      </div>

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2560&auto=format&fit=crop" 
            alt="Hero background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
            Discover Products You'll Love
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl mx-auto font-light">
            Elevate your everyday with our curated collection of premium essentials. Designed for modern living.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop">
              <Button size="lg" className="w-full sm:w-auto bg-white text-black hover:bg-gray-100">
                Shop Now
              </Button>
            </Link>
            <Link to="/shop?filter=new">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10">
                Explore Collection
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <Truck className="h-8 w-8 text-gray-900" />
              <h3 className="font-semibold text-lg text-gray-900">Free Shipping</h3>
              <p className="text-gray-500 text-sm">On all orders over $100</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <RefreshCw className="h-8 w-8 text-gray-900" />
              <h3 className="font-semibold text-lg text-gray-900">Easy Returns</h3>
              <p className="text-gray-500 text-sm">30-day return policy</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-gray-900" />
              <h3 className="font-semibold text-lg text-gray-900">Secure Checkout</h3>
              <p className="text-gray-500 text-sm">100% secure payment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link key={category.id} to={`/category/${category.slug}`} className="group relative h-80 overflow-hidden bg-gray-100 flex items-end justify-center pb-8">
              <img 
                src={`https://picsum.photos/seed/${category.slug}/600/800`}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
              <div className="relative z-10 bg-white/95 px-6 py-3 min-w-[160px] text-center transform transition-transform duration-300 group-hover:-translate-y-2">
                <span className="font-semibold text-gray-900">{category.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">Best Sellers</h2>
            <Link to="/shop?filter=bestsellers" className="hidden sm:flex items-center gap-1 text-sm font-medium text-black hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-10 sm:hidden">
            <Link to="/shop?filter=bestsellers">
              <Button variant="outline" className="w-full">View all Best Sellers</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="py-20 md:py-32 relative bg-black flex items-center">
        <div className="absolute inset-0 z-0 opacity-50">
          <img 
            src="https://images.unsplash.com/photo-1555529771-835f59bfc50c?q=80&w=2560&auto=format&fit=crop" 
            alt="Promotion" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">The Summer Collection</h2>
            <p className="text-lg text-gray-300 mb-8">Discover our new arrivals perfectly curated for the season. Limited time offer on select styles.</p>
            <Link to="/shop?collection=summer">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Explore Collection
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">New Arrivals</h2>
            <Link to="/shop?filter=new" className="hidden sm:flex items-center gap-1 text-sm font-medium text-black hover:underline">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gray-100 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">Join our newsletter</h2>
          <p className="text-gray-600 mb-8">Sign up to receive 10% off your first order, plus updates on new arrivals and exclusive offers.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <div className="flex-1">
              <Input type="email" placeholder="Enter your email" required className="bg-white" />
            </div>
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
