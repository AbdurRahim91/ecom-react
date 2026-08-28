import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Package, MapPin, Heart, LogOut } from 'lucide-react';
import Button from '@/components/common/Button';
import { cn } from '@/utils/utils';

const Account = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogout = () => {
    // Simulate logout
    navigate('/login');
  };

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: User },
    { id: 'orders', name: 'My Orders', icon: Package },
    { id: 'addresses', name: 'Addresses', icon: MapPin },
    { id: 'wishlist', name: 'Wishlist', icon: Heart },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">My Account</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors",
                    activeTab === tab.id 
                      ? "bg-gray-100 text-black border-l-4 border-black" 
                      : "text-gray-600 hover:bg-gray-50 hover:text-black border-l-4 border-transparent"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {tab.name}
                </button>
              );
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 border-l-4 border-transparent transition-colors mt-4"
            >
              <LogOut className="h-5 w-5" />
              Sign out
            </button>
          </nav>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Hello, User</h2>
              <p className="text-gray-600 mb-8">
                From your account dashboard you can view your recent orders, manage your shipping and billing addresses, and edit your password and account details.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-200 p-6 rounded-sm flex flex-col items-center text-center">
                  <Package className="h-8 w-8 text-black mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-1">Recent Orders</h3>
                  <p className="text-sm text-gray-500 mb-4">Track, return, or buy things again</p>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('orders')}>View Orders</Button>
                </div>
                <div className="border border-gray-200 p-6 rounded-sm flex flex-col items-center text-center">
                  <MapPin className="h-8 w-8 text-black mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-1">Your Addresses</h3>
                  <p className="text-sm text-gray-500 mb-4">Edit addresses for orders</p>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('addresses')}>Manage Addresses</Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Order History</h2>
              <div className="bg-gray-50 p-12 text-center border border-gray-200 border-dashed rounded-sm">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No orders placed yet</h3>
                <p className="text-gray-500 mb-6">You haven't placed any orders with us yet. Start shopping to see your orders here.</p>
                <Link to="/shop"><Button>Browse Products</Button></Link>
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Saved Addresses</h2>
              <div className="bg-gray-50 p-12 text-center border border-gray-200 border-dashed rounded-sm">
                <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No addresses saved</h3>
                <p className="text-gray-500 mb-6">Save an address to make checkout faster next time.</p>
                <Button>Add New Address</Button>
              </div>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Your Wishlist</h2>
              <div className="bg-gray-50 p-12 text-center border border-gray-200 border-dashed rounded-sm">
                <Heart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
                <p className="text-gray-500 mb-6">Save items you love to your wishlist to easily find them later.</p>
                <Link to="/shop"><Button>Explore Products</Button></Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;
