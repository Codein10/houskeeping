import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, Headphones, Star } from 'lucide-react';

const HERO_OFFERS = [
  {
    icon: '��',
    text: 'Get 20% OFF on your first order! Use code ',
    code: 'WELCOME20',
    color: 'bg-yellow-400 text-blue-900',
  },
  {
    icon: '🧹',
    text: 'Flat 25% OFF on all cleaning tools. Use code ',
    code: 'CLEAN25',
    color: 'bg-yellow-400 text-blue-900',
  },
  {
    icon: '🧴',
    text: 'Buy 1 Get 1 Free on select cleaning solutions. No code needed.',
    code: '',
    color: 'bg-pink-400 text-white',
  },
  {
    icon: '🚚',
    text: 'Free Shipping on all orders above ₹999. Auto-applied.',
    code: '',
    color: 'bg-green-400 text-white',
  },
  {
    icon: '🪔',
    text: 'Diwali Dhamaka: Up to 40% OFF! Use code ',
    code: 'DIWALI40',
    color: 'bg-orange-400 text-white',
  },
  {
    icon: '☀️',
    text: 'Summer Splash: 30% OFF on air fresheners. Use code ',
    code: 'SUMMER30',
    color: 'bg-blue-400 text-white',
  },
  {
    icon: '🎨',
    text: 'Holi Hungama: Flat 20% OFF sitewide. Use code ',
    code: 'HOLI20',
    color: 'bg-pink-400 text-white',
  },
];

export const Home = () => {
  // Hero offer carousel state
  const [heroOfferIdx, setHeroOfferIdx] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroOfferIdx((idx) => (idx + 1) % HERO_OFFERS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);
  const heroOffer = HERO_OFFERS[heroOfferIdx];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 text-white overflow-hidden">
        {/* Rotating Offer Banner */}
        <div className="absolute top-0 left-0 w-full flex justify-center z-20">
          <div className={`font-bold px-6 py-2 rounded-b-2xl shadow-lg text-lg flex items-center gap-2 animate-fade-in ${heroOffer.color} mt-0`}>
            <span className="text-2xl">{heroOffer.icon}</span>
            <span>{heroOffer.text}</span>
            {heroOffer.code && (
              <span className="font-mono bg-white/80 px-2 py-1 rounded text-blue-700 ml-1">{heroOffer.code}</span>
            )}
          </div>
        </div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              Welcome to <span className="text-yellow-300">Krazy Clean Hygiene Solutions</span>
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Krazy Clean Hygiene Solutions?</h2>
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

      {/* Special Offers Section */}
      <section className="py-20 bg-gradient-to-br from-yellow-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-yellow-700 mb-4">Special Offers</h2>
            <p className="text-xl text-yellow-900">Don't miss out on our latest deals and discounts!</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Example Offer Cards */}
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-yellow-200">
              <span className="text-5xl mb-4">🧹</span>
              <h3 className="text-2xl font-bold text-yellow-700 mb-2">Flat 25% OFF</h3>
              <p className="text-gray-700 mb-4">On all cleaning tools. Limited time only!</p>
              <span className="bg-yellow-100 text-yellow-800 px-4 py-1 rounded-full font-semibold mb-2">Use code: CLEAN25</span>
              <a href="/products?category=cleaning-tools" className="mt-4 bg-yellow-400 text-blue-900 font-bold px-6 py-2 rounded-lg hover:bg-yellow-300 transition">Shop Now</a>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-pink-200">
              <span className="text-5xl mb-4">🧴</span>
              <h3 className="text-2xl font-bold text-pink-700 mb-2">Buy 1 Get 1 Free</h3>
              <p className="text-gray-700 mb-4">On select cleaning solutions. While stocks last!</p>
              <span className="bg-pink-100 text-pink-800 px-4 py-1 rounded-full font-semibold mb-2">No code needed</span>
              <a href="/products?category=cleaning-solutions" className="mt-4 bg-pink-400 text-white font-bold px-6 py-2 rounded-lg hover:bg-pink-300 transition">Shop Now</a>
            </div>
            <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-green-200">
              <span className="text-5xl mb-4">🚚</span>
              <h3 className="text-2xl font-bold text-green-700 mb-2">Free Shipping</h3>
              <p className="text-gray-700 mb-4">On all orders above ₹999. Save more on every purchase!</p>
              <span className="bg-green-100 text-green-800 px-4 py-1 rounded-full font-semibold mb-2">Auto-applied</span>
              <a href="/products" className="mt-4 bg-green-400 text-white font-bold px-6 py-2 rounded-lg hover:bg-green-300 transition">Shop Now</a>
            </div>
          </div>
          {/* Festive Offers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-yellow-200 to-orange-100 rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-yellow-400">
              <span className="text-5xl mb-4">🪔</span>
              <h3 className="text-2xl font-bold text-orange-700 mb-2">Diwali Dhamaka</h3>
              <p className="text-gray-700 mb-4">Celebrate Diwali with up to 40% OFF on select products!</p>
              <span className="bg-orange-100 text-orange-800 px-4 py-1 rounded-full font-semibold mb-2">Use code: DIWALI40</span>
              <a href="/products" className="mt-4 bg-orange-400 text-white font-bold px-6 py-2 rounded-lg hover:bg-orange-300 transition">Shop Diwali</a>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-yellow-100 rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-blue-200">
              <span className="text-5xl mb-4">☀️</span>
              <h3 className="text-2xl font-bold text-blue-700 mb-2">Summer Splash</h3>
              <p className="text-gray-700 mb-4">Cool summer deals! Get 30% OFF on air fresheners and more.</p>
              <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full font-semibold mb-2">Use code: SUMMER30</span>
              <a href="/products?category=air-fresheners" className="mt-4 bg-blue-400 text-white font-bold px-6 py-2 rounded-lg hover:bg-blue-300 transition">Shop Summer</a>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-yellow-100 rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-pink-300">
              <span className="text-5xl mb-4">🎨</span>
              <h3 className="text-2xl font-bold text-pink-700 mb-2">Holi Hungama</h3>
              <p className="text-gray-700 mb-4">Enjoy Holi with colorful savings! Flat 20% OFF sitewide.</p>
              <span className="bg-pink-100 text-pink-800 px-4 py-1 rounded-full font-semibold mb-2">Use code: HOLI20</span>
              <a href="/products" className="mt-4 bg-pink-400 text-white font-bold px-6 py-2 rounded-lg hover:bg-pink-300 transition">Shop Holi</a>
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

      {/* Featured Categories Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-blue-700 mb-4">Featured Categories</h2>
            <p className="text-xl text-blue-900">Explore our most popular housekeeping essentials</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <a href="/products?category=tissue-paper" className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-blue-200 hover:shadow-xl transition">
              <span className="text-5xl mb-4">🧻</span>
              <h3 className="text-lg font-bold text-blue-700 mb-2 text-center">All Types Tissue Paper</h3>
            </a>
            <a href="/products?category=dustbin" className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-green-200 hover:shadow-xl transition">
              <span className="text-5xl mb-4">🗑️</span>
              <h3 className="text-lg font-bold text-green-700 mb-2 text-center">Dustbin SS & Plastic</h3>
            </a>
            <a href="/products?category=door-mat" className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-yellow-200 hover:shadow-xl transition">
              <span className="text-5xl mb-4">🛏️</span>
              <h3 className="text-lg font-bold text-yellow-700 mb-2 text-center">Door Mat</h3>
            </a>
            <a href="/products?category=cleaning-chemicals-tools" className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-purple-200 hover:shadow-xl transition">
              <span className="text-5xl mb-4">🧴</span>
              <h3 className="text-lg font-bold text-purple-700 mb-2 text-center">Cleaning Chemicals Tools</h3>
            </a>
            <a href="/products?category=house-keeping-materials" className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-pink-200 hover:shadow-xl transition">
              <span className="text-5xl mb-4">🧹</span>
              <h3 className="text-lg font-bold text-pink-700 mb-2 text-center">All Types House Keeping Materials</h3>
            </a>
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

      {/* Partners Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Partners</h2>
            <p className="text-lg text-gray-600">We proudly partner with leading brands in hygiene and cleaning solutions</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {[
              "Feather's",
              'Jade',
              'Pudumjee Hygiene',
              'Trew Orbit',
              'Diversey',
              'Godrej',
              'Kimberly Clark',
              '3M',
              'Taski',
              'Roots',
              'Premier',
              'Buzil Rossari',
              'Schevaran',
              'Vim',
              'Harpic',
              'Lizol',
              'Dettol',
              'Domex',
              'Clorox',
              'Scotch-Brite',
              'Unilever',
            ].map((brand, idx) => (
              <span
                key={idx}
                className="inline-block bg-gradient-to-r from-blue-100 to-purple-100 text-blue-900 font-semibold px-6 py-3 rounded-full shadow hover:shadow-lg hover:bg-blue-200 transition-all duration-200 text-lg mb-2 border border-blue-200 cursor-pointer"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-xl text-gray-600">We'd love to hear from you!</p>
          </div>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-gray-700">Phone:</span>
              <span className="text-gray-600">9540383305</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold text-gray-700">Email:</span>
              <span className="text-gray-600">krazycleanhygiene@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-semibold text-gray-700">Address:</span>
              <span className="text-gray-600">Office No. F-02A, H-119, sector-63, Noida (U.P)</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};