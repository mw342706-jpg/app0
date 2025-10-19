import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MarqueeBanner from '../components/MarqueeBanner';
import ProductCard from '../components/ProductCard';
import { mockProducts } from '../data/mockProducts';
import { Package, DollarSign, Headphones, Shield } from 'lucide-react';
import { Button } from '../components/ui/button';
import { toast } from '../hooks/use-toast';

const HomePage = () => {
  const [email, setEmail] = useState('');
  const featuredProducts = mockProducts.slice(0, 20);
  
  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "You'll get 20% off on your next purchase.",
      });
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Banner with Marquee */}
      <div className="pt-16">
        <div className="w-full h-[60vh] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
          <div className="text-center z-10">
            <h1 className="text-6xl md:text-8xl font-serif tracking-wider mb-4">FASTIVO</h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">Discover Trendy Fashion</p>
            <Link to="/all-products">
              <Button size="lg" className="bg-black text-white hover:bg-gray-800 px-8 py-6 text-lg">
                Shop Now
              </Button>
            </Link>
          </div>
          <div className="absolute bottom-0 w-full">
            <MarqueeBanner />
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif">Products</h2>
          <Link to="/all-products" className="text-sm font-medium hover:underline">
            See all
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/all-products">
            <Button size="lg" className="bg-black text-white hover:bg-gray-800">
              See all products
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <Package size={32} className="text-gray-900" />
              </div>
              <h3 className="font-semibold text-lg">Ship It Free</h3>
              <p className="text-sm text-gray-600">
                Free delivery on all qualifying orders, straight to your door.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <DollarSign size={32} className="text-gray-900" />
              </div>
              <h3 className="font-semibold text-lg">Money-Back Guarantee</h3>
              <p className="text-sm text-gray-600">
                Return your item for a full refund if it doesn't meet your expectations.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <Headphones size={32} className="text-gray-900" />
              </div>
              <h3 className="font-semibold text-lg">24/7 Customer Support</h3>
              <p className="text-sm text-gray-600">
                Our team is available 24/7 to address your inquiries.
              </p>
            </div>

            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <Shield size={32} className="text-gray-900" />
              </div>
              <h3 className="font-semibold text-lg">Safe Checkout</h3>
              <p className="text-sm text-gray-600">
                Your payment details are always protected with advanced security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Save 20% on Your Purchase Today.
          </h2>
          <form onSubmit={handleNewsletter} className="mt-8 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-6 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
            <Button 
              type="submit" 
              size="lg"
              className="bg-black text-white hover:bg-gray-800 px-8"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
