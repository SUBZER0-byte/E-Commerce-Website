import { Link } from "react-router-dom"
import { motion } from "framer-motion";
import { ShoppingBag, Home, Search } from 'lucide-react';

const NotFound = () => {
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
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="text-center max-w-md">
        <motion.div variants={itemVariants}>
          <div className="relative mb-8">
            <div className="text-9xl font-bold text-gray-600 opacity-10">404</div>
            <div className="absolute inset-0 flex items-center justify-center">
              <ShoppingBag className="w-32 h-32 text-gray-600" />
            </div>
          </div>
          
          <motion.h1 
            className="text-3xl font-bold text-gray-800 mb-4"
            variants={itemVariants}
          >
            Page Not Found
          </motion.h1>
          
          <motion.p 
            className="text-gray-600 mb-8"
            variants={itemVariants}
          >
            The page you are looking for doesn't exist or has been moved. 
            But don't worry, our AI assistant can help you find what you need!
          </motion.p>

          <motion.div 
            className="space-y-4"
            variants={itemVariants}
          >
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-gradient-to-r from-gray-600 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-gray-700 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl w-full"
            >
              <Home className="w-5 h-5 mr-2" />
              Go Back Home
            </Link>
            
            <Link
              to="/products"
              className="inline-flex items-center justify-center border-2 border-gray-600 text-gray-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 w-full"
            >
              <Search className="w-5 h-5 mr-2" />
              Browse Products
            </Link>
          </motion.div>

          <motion.p 
            className="mt-8 text-gray-500 text-sm"
            variants={itemVariants}
          >
            Need help? Try asking our AI assistant for product recommendations or navigation help.
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default NotFound