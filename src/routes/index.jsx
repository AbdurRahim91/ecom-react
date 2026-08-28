import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/Home';
import Shop from '@/pages/Shop';
import ProductDetails from '@/pages/ProductDetails';
import Cart from '@/pages/Cart';

import Categories from '@/pages/Categories';
import Checkout from '@/pages/Checkout';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import Account from '@/pages/Account';

import Wishlist from '@/pages/Wishlist';
import Search from '@/pages/Search';

// Placeholder components for routes not yet implemented
const Placeholder = ({ title }) => (
  <div className="flex h-[60vh] items-center justify-center">
    <h1 className="text-3xl font-bold text-gray-300">{title} (Coming Soon)</h1>
  </div>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <Placeholder title="404 - Not Found" />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'shop',
        element: <Shop />,
      },
      {
        path: 'search',
        element: <Search />,
      },
      {
        path: 'categories',
        element: <Categories />,
      },
      {
        path: 'category/:slug',
        element: <Shop />,
      },
      {
        path: 'product/:slug',
        element: <ProductDetails />,
      },
      {
        path: 'cart',
        element: <Cart />,
      },
      {
        path: 'wishlist',
        element: <Wishlist />,
      },
      {
        path: 'account',
        element: <Account />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: 'register',
        element: <Register />,
      },
      {
        path: 'checkout',
        element: <Checkout />,
      },
    ],
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
