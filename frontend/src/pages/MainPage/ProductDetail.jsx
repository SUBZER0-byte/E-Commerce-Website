import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('Space Gray');
  const [selectedSize, setSelectedSize] = useState('M');

  const product = {
    id: 1,
    name: "Wireless Noise-Canceling Headphones",
    category: "Electronics",
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 1245,
    description: "Experience premium sound quality with our latest wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort for all-day wear.",
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Quick charging (5 min = 3 hours)",
      "Hi-Res Audio support",
      "Voice assistant compatible",
      "Foldable design"
    ],
    colors: [
      { name: "Space Gray", value: "#374151" },
      { name: "Midnight Blue", value: "#1e3a8a" },
      { name: "Silver", value: "#9ca3af" },
      { name: "Forest Green", value: "#065f46" }
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&h=600&fit=crop"
    ],
    aiRecommendations: [
      "92% of buyers recommend this product",
      "Frequently bought with carrying case",
      "Best for: Travelers, Commuters, Music Enthusiasts",
      "AI Match Score: 94/100"
    ]
  };

  const benefits = [
    { icon: <Truck className="w-6 h-6" />, text: "Free Shipping", subtext: "On orders over $50" },
    { icon: <RotateCcw className="w-6 h-6" />, text: "30-Day Returns", subtext: "Easy return policy" },
    { icon: <Shield className="w-6 h-6" />, text: "2-Year Warranty", subtext: "Full coverage" }
  ];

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
      className="min-h-screen bg-gray-50 font-[Inter] py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/products')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-8"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="ml-1">Back to Products</span>
        </button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
              <div className="h-96 bg-gray-200 rounded-lg overflow-hidden mb-4">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {product.images.slice(1).map((img, idx) => (
                  <div key={idx} className="h-24 bg-gray-200 rounded-lg overflow-hidden">
                    <img src={img} alt={`Product ${idx + 2}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <motion.div variants={containerVariants}>
              {/* Category & Rating */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <div className="flex items-center">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">({product.reviews} reviews)</span>
                </div>
              </div>

              {/* Product Name */}
              <motion.h1 
                className="text-3xl font-bold text-gray-800 mb-4"
                variants={itemVariants}
              >
                {product.name}
              </motion.h1>

              {/* Price */}
              <motion.div 
                className="flex items-center mb-6"
                variants={itemVariants}
              >
                <span className="text-3xl font-bold text-gray-700">${product.price.toFixed(2)}</span>
                <span className="ml-4 text-xl text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="ml-4 text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </motion.div>

              {/* Description */}
              <motion.p 
                className="text-gray-600 mb-6 leading-relaxed"
                variants={itemVariants}
              >
                {product.description}
              </motion.p>

              {/* AI Recommendations */}
              <motion.div 
                className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 mb-6"
                variants={itemVariants}
              >
                <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                  <div className="w-3 h-3 bg-gradient-to-r from-gray-500 to-gray-700 rounded-full mr-2"></div>
                  AI Shopping Assistant Recommends:
                </h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {product.aiRecommendations.map((rec, idx) => (
                    <li key={idx}>• {rec}</li>
                  ))}
                </ul>
              </motion.div>

              {/* Color Selection */}
              <motion.div 
                className="mb-6"
                variants={itemVariants}
              >
                <h3 className="font-semibold text-gray-800 mb-3">Color: {selectedColor}</h3>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color.name 
                          ? 'border-gray-700 scale-110' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Size Selection */}
              <motion.div 
                className="mb-6"
                variants={itemVariants}
              >
                <h3 className="font-semibold text-gray-800 mb-3">Size</h3>
                <div className="flex space-x-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-2 rounded-lg border transition-all ${
                        selectedSize === size
                          ? 'bg-gray-700 text-white border-gray-700'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Quantity */}
              <motion.div 
                className="mb-6"
                variants={itemVariants}
              >
                <h3 className="font-semibold text-gray-800 mb-3">Quantity</h3>
                <div className="flex items-center">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border border-gray-300 rounded-l-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <div className="w-16 h-10 border-t border-b border-gray-300 flex items-center justify-center">
                    {quantity}
                  </div>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border border-gray-300 rounded-r-lg flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 mb-8"
                variants={itemVariants}
              >
                <button className="flex-1 bg-gradient-to-r from-gray-700 to-gray-900 text-white py-3 rounded-lg font-semibold hover:from-gray-800 hover:to-gray-900 transition-all flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart • ${(product.price * quantity).toFixed(2)}
                </button>
                <button className="flex-1 border-2 border-gray-700 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center justify-center">
                  <Heart className="w-5 h-5 mr-2" />
                  Add to Wishlist
                </button>
              </motion.div>

              {/* Benefits */}
              <motion.div 
                className="grid grid-cols-3 gap-4 mb-8"
                variants={itemVariants}
              >
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-gray-600 mb-2 flex justify-center">
                      {benefit.icon}
                    </div>
                    <div className="text-sm font-semibold text-gray-800">{benefit.text}</div>
                    <div className="text-xs text-gray-500">{benefit.subtext}</div>
                  </div>
                ))}
              </motion.div>

              {/* Features */}
              <motion.div 
                className="bg-white rounded-xl shadow-sm p-6"
                variants={itemVariants}
              >
                <h3 className="font-semibold text-gray-800 mb-4">Key Features</h3>
                <ul className="grid grid-cols-2 gap-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-gray-700 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* AI Comparison Banner */}
        <motion.div 
          className="mt-12 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-8 text-white text-center"
          variants={itemVariants}
        >
          <h3 className="text-2xl font-bold mb-4">Still Deciding?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Our AI assistant can compare this product with similar items and help you make the best choice.
          </p>
          <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Compare with AI Assistant
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;