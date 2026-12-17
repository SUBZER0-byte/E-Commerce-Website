import { motion } from "framer-motion";
import { Filter, Search, Star, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

const Products = () => {
  const [filter, setFilter] = useState('all');
  
  const products = [
    {
      id: 1,
      name: "Wireless Noise-Canceling Headphones",
      category: "Electronics",
      price: 299.99,
      rating: 4.8,
      reviews: 1245,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
      tags: ["wireless", "noise-canceling", "bluetooth"],
      color: "Black"
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      category: "Wearables",
      price: 249.99,
      rating: 4.6,
      reviews: 892,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
      tags: ["fitness", "heart-rate", "waterproof"],
      color: "Midnight Blue"
    },
    {
      id: 3,
      name: "Professional Laptop Backpack",
      category: "Accessories",
      price: 89.99,
      rating: 4.9,
      reviews: 456,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
      tags: ["laptop", "travel", "water-resistant"],
      color: "Gray"
    },
    {
      id: 4,
      name: "Smart Coffee Maker",
      category: "Home",
      price: 199.99,
      rating: 4.7,
      reviews: 678,
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
      tags: ["smart", "app-controlled", "programmable"],
      color: "Stainless Steel"
    },
    {
      id: 5,
      name: "Gaming Keyboard",
      category: "Electronics",
      price: 129.99,
      rating: 4.5,
      reviews: 321,
      image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop",
      tags: ["gaming", "rgb", "mechanical"],
      color: "RGB"
    },
    {
      id: 6,
      name: "Portable Speaker",
      category: "Electronics",
      price: 79.99,
      rating: 4.4,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
      tags: ["portable", "bluetooth", "waterproof"],
      color: "Red"
    },
    {
      id: 7,
      name: "Smartphone Gimbal",
      category: "Accessories",
      price: 99.99,
      rating: 4.8,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop",
      tags: ["camera", "stabilizer", "portable"],
      color: "Black"
    },
    {
      id: 8,
      name: "Wireless Earbuds",
      category: "Electronics",
      price: 159.99,
      rating: 4.7,
      reviews: 789,
      image: "https://images.unsplash.com/photo-1590658165737-15a047b8b5e9?w=400&h=400&fit=crop",
      tags: ["wireless", "true-wireless", "noise-canceling"],
      color: "White"
    }
  ];

  const categories = ["all", "Electronics", "Wearables", "Accessories", "Home"];
  const filteredProducts = filter === 'all' 
    ? products 
    : products.filter(product => product.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 font-[Inter]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Products</h1>
          <p className="text-gray-600">Discover amazing products with AI-powered recommendations</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 bg-white rounded-xl shadow-sm p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products... Ask AI for help"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-600"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <span className="text-gray-700 font-medium">Filter:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setFilter(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      filter === category
                        ? 'bg-gradient-to-r from-gray-500 to-gray-700 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendation Banner */}
        <motion.div 
          className="mb-8 bg-gradient-to-r from-gray-500 to-gray-700 rounded-xl p-6 text-white"
          variants={itemVariants}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">AI Shopping Assistant Says:</h3>
              <p className="opacity-90">Based on popular trends, we recommend checking out our wireless audio collection!</p>
            </div>
            <button className="bg-white text-gray-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Show Recommendations
            </button>
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-200"
            >
              <div className="h-48 bg-gray-200 relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <button className="bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
                    {product.category}
                  </span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-700">{product.rating}</span>
                    <span className="ml-1 text-sm text-gray-500">({product.reviews})</span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{product.name}</h3>
                
                <div className="mb-3">
                  <div className="flex flex-wrap gap-1 mb-2">
                    {product.tags.slice(0, 2).map((tag, idx) => (
                      <span key={idx} className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <div className="w-3 h-3 rounded-full bg-gray-400 mr-2"></div>
                    {product.color}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-gray-600">${product.price.toFixed(2)}</span>
                  </div>
                  <button className="bg-gradient-to-r from-gray-600 to-gray-800 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-gray-700 hover:to-gray-900 transition-colors flex items-center">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* AI Comparison Tool */}
        <motion.div 
          className="mt-12 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-8 text-white"
          variants={itemVariants}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Need Help Choosing?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Let our AI assistant compare products and recommend the best option for your needs.
            </p>
            <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start AI Comparison
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Products;