import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCategories, getAllProducts } from '../services/productService';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';

export const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const categoriesData = getCategories();
        const productsData = getAllProducts();
        
        // Add product count to each category
        const categoriesWithCount = categoriesData.map(category => {
          const count = productsData.filter(product => product.category === category.value).length;
          const categoryProducts = productsData.filter(product => product.category === category.value);
          const avgRating = categoryProducts.length > 0 
            ? (categoryProducts.reduce((sum, p) => sum + p.rating, 0) / categoryProducts.length).toFixed(1)
            : 0;
          
          return {
            ...category,
            count,
            avgRating,
            products: categoryProducts.slice(0, 3) // Show first 3 products as preview
          };
        });

        setCategories(categoriesWithCount);
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop by Category</h1>
        <p className="text-gray-600">Find exactly what you need for your cleaning tasks</p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <div key={category.value} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
            {/* Category Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{category.label}</h3>
                    <p className="text-sm text-gray-500">{category.count} products</p>
                  </div>
                </div>
                {category.avgRating > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{category.avgRating}</span>
                  </div>
                )}
              </div>
              
              <Link
                to={`/products?category=${category.value}`}
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
              >
                View all products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Product Previews */}
            {category.products.length > 0 && (
              <div className="p-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Popular in this category:</h4>
                <div className="space-y-3">
                  {category.products.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-sm font-medium text-gray-900 truncate">{product.name}</h5>
                        <p className="text-sm text-green-600 font-semibold">₹{product.price}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-500">{product.rating}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* All Products Link */}
      <div className="mt-12 text-center">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors"
        >
          View All Products
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}; 