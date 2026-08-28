import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '@/store/useCartStore';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { Diamond, CheckCircle, ArrowLeft } from 'lucide-react';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotals, clearCart } = useCartStore();
  const { subtotal, tax, shipping, total } = getTotals();
  
  const [step, setStep] = useState(1); // 1: Info, 2: Shipping, 3: Payment
  const [isProcessing, setIsProcessing] = useState(false);

  // If cart is empty, redirect back
  if (items.length === 0 && step !== 4) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call for processing payment
    setTimeout(() => {
      setIsProcessing(false);
      setStep(4); // Success step
      clearCart();
    }, 1500);
  };

  if (step === 4) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-16 bg-gray-50">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Order Confirmed!</h1>
        <p className="text-gray-500 mb-2">Thank you for your purchase. Your order #ORD-{Math.floor(Math.random() * 90000) + 10000} has been received.</p>
        <p className="text-gray-500 mb-8 max-w-sm text-center">
          We've sent a confirmation email with your order details and tracking information.
        </p>
        <Link to="/shop">
          <Button size="lg">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col-reverse lg:flex-row gap-12">
        {/* Main Checkout Forms */}
        <div className="flex-1">
          {/* Breadcrumb Steps */}
          <nav className="flex items-center gap-2 text-sm font-medium mb-10">
            <Link to="/cart" className="text-gray-500 hover:text-black">Cart</Link>
            <span className="text-gray-300">/</span>
            <span className={step >= 1 ? "text-black" : "text-gray-400"}>Information</span>
            <span className="text-gray-300">/</span>
            <span className={step >= 2 ? "text-black" : "text-gray-400"}>Shipping</span>
            <span className="text-gray-300">/</span>
            <span className={step >= 3 ? "text-black" : "text-gray-400"}>Payment</span>
          </nav>

          <form onSubmit={step === 3 ? handlePlaceOrder : (e) => { e.preventDefault(); setStep(s => s + 1); }}>
            
            {/* Step 1: Information */}
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                <div className="bg-white p-6 md:p-8 rounded-sm border border-gray-200 shadow-sm">
                  <div className="flex justify-between items-end mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Contact information</h2>
                    <span className="text-sm text-gray-500">
                      Already have an account? <Link to="/login" className="text-black hover:underline">Log in</Link>
                    </span>
                  </div>
                  <Input label="Email address" type="email" required />
                  
                  <div className="flex items-center mt-4">
                    <input type="checkbox" id="offers" className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black" />
                    <label htmlFor="offers" className="ml-2 block text-sm text-gray-600">Email me with news and offers</label>
                  </div>
                </div>

                <div className="bg-white p-6 md:p-8 rounded-sm border border-gray-200 shadow-sm space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping address</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="First name" required />
                    <Input label="Last name" required />
                  </div>
                  <Input label="Address" placeholder="Street address or P.O. Box" required />
                  <Input label="Apartment, suite, etc. (optional)" />
                  <div className="grid grid-cols-3 gap-4">
                    <Input label="City" required className="col-span-1" />
                    <Input label="State" required className="col-span-1" />
                    <Input label="ZIP code" required className="col-span-1" />
                  </div>
                  <Input label="Phone" type="tel" required />
                </div>

                <div className="flex justify-between items-center pt-4">
                  <Link to="/cart" className="text-sm text-gray-500 hover:text-black flex items-center gap-1">
                    <ArrowLeft className="h-4 w-4" /> Return to cart
                  </Link>
                  <Button type="submit" size="lg">Continue to shipping</Button>
                </div>
              </div>
            )}

            {/* Step 2: Shipping Method */}
            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="bg-white rounded-sm border border-gray-200 shadow-sm">
                  <div className="p-4 border-b border-gray-200 flex justify-between items-center text-sm">
                    <span className="text-gray-500 w-24">Contact</span>
                    <span className="flex-1">user@example.com</span>
                    <button type="button" onClick={() => setStep(1)} className="text-black hover:underline">Change</button>
                  </div>
                  <div className="p-4 flex justify-between items-center text-sm">
                    <span className="text-gray-500 w-24">Ship to</span>
                    <span className="flex-1">123 Main St, New York NY 10001</span>
                    <button type="button" onClick={() => setStep(1)} className="text-black hover:underline">Change</button>
                  </div>
                </div>

                <div className="bg-white p-6 md:p-8 rounded-sm border border-gray-200 shadow-sm space-y-4">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping method</h2>
                  
                  <label className="flex items-center justify-between p-4 border border-black bg-gray-50 rounded-sm cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping_method" defaultChecked className="h-4 w-4 text-black focus:ring-black border-gray-300" />
                      <div>
                        <p className="font-medium text-gray-900">Standard Shipping</p>
                        <p className="text-sm text-gray-500">3-5 business days</p>
                      </div>
                    </div>
                    <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </label>

                  <label className="flex items-center justify-between p-4 border border-gray-200 hover:border-gray-300 rounded-sm cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping_method" className="h-4 w-4 text-black focus:ring-black border-gray-300" />
                      <div>
                        <p className="font-medium text-gray-900">Express Shipping</p>
                        <p className="text-sm text-gray-500">1-2 business days</p>
                      </div>
                    </div>
                    <span className="font-medium">$25.00</span>
                  </label>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <button type="button" onClick={() => setStep(1)} className="text-sm text-gray-500 hover:text-black flex items-center gap-1">
                    <ArrowLeft className="h-4 w-4" /> Return to information
                  </button>
                  <Button type="submit" size="lg">Continue to payment</Button>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="bg-white p-6 md:p-8 rounded-sm border border-gray-200 shadow-sm">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Payment</h2>
                  <p className="text-sm text-gray-500 mb-6">All transactions are secure and encrypted.</p>
                  
                  <div className="border border-gray-200 rounded-sm overflow-hidden">
                    <div className="p-4 bg-gray-50 border-b border-gray-200 flex items-center gap-3">
                      <input type="radio" id="cc" name="payment" defaultChecked className="h-4 w-4 text-black focus:ring-black border-gray-300" />
                      <label htmlFor="cc" className="font-medium">Credit card</label>
                    </div>
                    <div className="p-4 space-y-4 bg-white">
                      <Input placeholder="Card number" required />
                      <Input placeholder="Name on card" required />
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="Expiration date (MM / YY)" required />
                        <Input placeholder="Security code" required />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <button type="button" onClick={() => setStep(2)} className="text-sm text-gray-500 hover:text-black flex items-center gap-1">
                    <ArrowLeft className="h-4 w-4" /> Return to shipping
                  </button>
                  <Button type="submit" size="lg" isLoading={isProcessing}>
                    {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                  </Button>
                </div>
              </div>
            )}
            
          </form>
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-white border border-gray-200 rounded-sm p-6 sticky top-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto no-scrollbar pr-2">
              {items.map((item, i) => (
                <div key={i} className="flex gap-4 items-center">
                  <div className="relative w-16 h-16 bg-gray-100 rounded-sm border border-gray-200 flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover rounded-sm" />
                    <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</h4>
                    {item.variant && (
                      <p className="text-xs text-gray-500 mt-1">
                        {item.variant.color && item.variant.color} 
                        {item.variant.color && item.variant.size && ' / '} 
                        {item.variant.size && item.variant.size}
                      </p>
                    )}
                  </div>
                  <span className="text-sm font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3 mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-gray-900">Total</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-gray-500">USD</span>
                  <span className="text-2xl font-bold text-gray-900">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
