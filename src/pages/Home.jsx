import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, Headphones, Star } from 'lucide-react';

export const Home = () => (
  <div className="min-h-screen">
    {/* Hero Section */}
    <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Welcome to <span className="text-yellow-300">CleanSpace</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Your one-stop destination for premium housekeeping supplies. 
            Clean smarter, not harder with our carefully curated products.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all duration-300 flex items-center justify-center group"
            >
              Start Shopping
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/categories"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Features Section */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose CleanSpace?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing you with the best cleaning solutions and exceptional service.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Quality Guaranteed</h3>
            <p className="text-gray-600">
              All our products are tested and verified for quality. 30-day money-back guarantee on all purchases.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Truck className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">Fast Delivery</h3>
            <p className="text-gray-600">
              Same-day delivery available in major cities. Free shipping on orders above ₹999.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Headphones className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-4">24/7 Support</h3>
            <p className="text-gray-600">
              Our customer support team is always ready to help you with any questions or concerns.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Categories Preview */}
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
          <p className="text-xl text-gray-600">Find exactly what you need for your cleaning tasks</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            { name: 'Cleaning Tools', category: 'cleaning-tools', count: '6 items', icon: '🧽' },
            { name: 'Cleaning Solutions', category: 'cleaning-solutions', count: '3 items', icon: '🧴' },
            { name: 'Kitchen Cleaning', category: 'kitchen-cleaning', count: '3 items', icon: '🍽️' },
            { name: 'Bathroom Cleaning', category: 'bathroom-cleaning', count: '3 items', icon: '🚿' },
            { name: 'Laundry Care', category: 'laundry-care', count: '3 items', icon: '👕' },
            { name: 'Air Fresheners', category: 'air-fresheners', count: '3 items', icon: '🌸' },
            { name: 'Waste Management', category: 'waste-management', count: '3 items', icon: '🗑️' },
            { name: 'Storage & Organization', category: 'storage-organization', count: '3 items', icon: '📦' }
          ].map((category, index) => (
            <Link
              key={index}
              to={category.category === 'all' ? '/products' : `/products?category=${category.category}`}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-4xl">{category.icon}</span>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500">{category.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Priya Sharma",
              comment: "Amazing quality products at great prices. Fast delivery and excellent customer service!",
              rating: 5
            },
            {
              name: "Rajesh Kumar",
              comment: "The cleaning supplies I ordered exceeded my expectations. Will definitely order again.",
              rating: 5
            },
            {
              name: "Meera Patel",
              comment: "Best online store for housekeeping supplies. Highly recommended!",
              rating: 5
            }
          ].map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">"{testimonial.comment}"</p>
              <p className="font-semibold text-gray-900">- {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);