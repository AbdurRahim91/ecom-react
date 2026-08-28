import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Star, Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { products } from '@/data/products';
import { useCartStore } from '@/store/useCartStore';
import Button from '@/components/common/Button';
import { cn } from '@/utils/utils';

const ProductDetails = () => {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug) || products[0]; // fallback for demo
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    // Reset selections on product change
    setSelectedImage(0);
    if (product) {
      setSelectedColor(product.colors?.[0] || null);
      setSelectedSize(product.sizes?.[0] || null);
      setQuantity(1);
    }
    window.scrollTo(0, 0);
  }, [product]);

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  const handleAddToCart = () => {
    addItem(product, quantity, { color: selectedColor, size: selectedSize });
    // Toast notification could go here
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-black">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link to={`/shop?category=${product.category}`} className="hover:text-black capitalize">{product.category}</Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-gray-900 font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Image Gallery */}
        <div className="flex flex-col-reverse lg:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible no-scrollbar pb-2 lg:pb-0">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={cn(
                  "relative w-20 lg:w-24 aspect-square flex-shrink-0 overflow-hidden bg-gray-100",
                  selectedImage === idx ? "ring-2 ring-black" : "opacity-70 hover:opacity-100"
                )}
              >
                <img src={img} alt={`Thumbnail ${idx+1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          {/* Main Image */}
          <div className="flex-1 aspect-[4/5] bg-gray-100 relative overflow-hidden">
            <img 
              src={product.images[selectedImage]} 
              alt={product.name} 
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-6">
            <h2 className="text-sm tracking-wider uppercase text-gray-500 mb-2">{product.brand}</h2>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("h-5 w-5", i < Math.floor(product.rating) ? "fill-current" : "text-gray-300")} />
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-900 ml-1">{product.rating}</span>
                <span className="text-sm text-gray-500 underline ml-1">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.compareAtPrice && (
                <span className="text-lg text-gray-500 line-through">${product.compareAtPrice.toFixed(2)}</span>
              )}
            </div>
          </div>

          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Variants */}
          <div className="space-y-6 mb-8 border-t border-b border-gray-200 py-6">
            {product.colors && product.colors.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-900">Color</h3>
                  <span className="text-sm text-gray-500">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "px-4 py-2 text-sm border transition-colors",
                        selectedColor === color 
                          ? "border-black bg-black text-white" 
                          : "border-gray-200 text-gray-900 hover:border-gray-900"
                      )}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-medium text-gray-900">Size</h3>
                  <button className="text-sm text-gray-500 underline">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "min-w-[3rem] px-3 py-2 text-sm border transition-colors",
                        selectedSize === size 
                          ? "border-black bg-black text-white" 
                          : "border-gray-200 text-gray-900 hover:border-gray-900"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center border border-gray-300 w-32 h-12">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors"
              >
                -
              </button>
              <span className="flex-1 text-center font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors"
              >
                +
              </button>
            </div>
            
            <Button onClick={handleAddToCart} size="lg" className="flex-1 w-full">
              Add to Cart
            </Button>
            
            <Button variant="outline" size="icon" className="h-12 w-12 flex-shrink-0 hidden sm:flex border-gray-300">
              <Heart className="h-5 w-5 text-gray-700" />
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 text-sm text-gray-600 bg-gray-50 p-6 rounded-sm">
            <div className="flex items-center gap-3">
              <Truck className="h-5 w-5 text-gray-900" />
              <span>Free shipping over $100</span>
            </div>
            <div className="flex items-center gap-3">
              <RotateCcw className="h-5 w-5 text-gray-900" />
              <span>30-day return policy</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-gray-900" />
              <span>Secure checkout</span>
            </div>
            <div className="flex items-center gap-3">
              <Share2 className="h-5 w-5 text-gray-900" />
              <button className="underline hover:text-black">Share this product</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
