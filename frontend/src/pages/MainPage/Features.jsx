import { motion } from "framer-motion";
import { Sparkles, Shield, Zap, Search, Headphones, TrendingUp, BarChart, Smartphone } from 'lucide-react';

const Features = () => {
  const features = [
    {
      title: 'AI-Powered Recommendations',
      desc: 'Our intelligent AI analyzes your browsing history and preferences to suggest products you\'ll love. Get personalized recommendations that evolve with your shopping patterns.',
      icon: <Sparkles className="w-8 h-8" />,
      color: 'from-gray-500 to-gray-700'
    },
    {
      title: 'Smart Search Assistant',
      desc: 'Find exactly what you\'re looking for with our AI-powered search. Describe what you need in natural language and get instant, accurate product matches.',
      icon: <Search className="w-8 h-8" />,
      color: 'from-gray-500 to-gray-700'
    },
    {
      title: '24/7 AI Shopping Assistant',
      desc: 'Get instant answers to your questions about products, sizing, availability, and more. Our AI assistant is always available to help you shop smarter.',
      icon: <Headphones className="w-8 h-8" />,
      color: 'from-gray-500 to-gray-700'
    },
    {
      title: 'Price Optimization',
      desc: 'Our AI tracks prices across the web to ensure you always get the best deals. Get notified when prices drop on your favorite items.',
      icon: <TrendingUp className="w-8 h-8" />,
      color: 'from-gray-500 to-gray-700'
    },
    {
      title: 'Smart Cart Management',
      desc: 'AI helps you manage your cart intelligently by suggesting complementary items and alerting you about better alternatives or upcoming sales.',
      icon: <BarChart className="w-8 h-8" />,
      color: 'from-gray-500 to-gray-700'
    },
    {
      title: 'Mobile-First Experience',
      desc: 'Shop on the go with our mobile-optimized platform. Get AI recommendations and assistant access right from your smartphone.',
      icon: <Smartphone className="w-8 h-8" />,
      color: 'from-gray-500 to-gray-700'
    }
  ];

  // Animation variants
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

  const featureCardVariants = {
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-[Inter] py-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div 
          className="text-center py-12"
          variants={containerVariants}
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-500 to-gray-700 bg-clip-text text-transparent"
            variants={itemVariants}
          >
            AI-Powered Shopping Features
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed"
            variants={itemVariants}
          >
            Discover how artificial intelligence transforms your shopping experience with 
            intelligent features designed to make every purchase perfect.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="py-8"
          variants={containerVariants}
        >
          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={featureCardVariants}
                whileHover="hover"
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200"
              >
                <div className={`h-2 bg-gradient-to-r ${feature.color}`} />
                <div className="p-6">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} text-white mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* How It Works Section */}
        <motion.div 
          className="py-16"
          variants={containerVariants}
        >
          <motion.h2 
            className="text-3xl font-bold text-center text-gray-800 mb-12"
            variants={itemVariants}
          >
            How E-ShopAI Works
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            {[
              { step: '01', title: 'Browse & Shop', desc: 'Explore our wide range of products' },
              { step: '02', title: 'AI Analysis', desc: 'Our AI learns your preferences' },
              { step: '03', title: 'Smart Suggestions', desc: 'Get personalized recommendations' },
              { step: '04', title: 'Happy Purchase', desc: 'Make informed buying decisions' }
            ].map((step, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-gray-500 to-gray-800 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          className="bg-gradient-to-r from-gray-600 to-gray-800 rounded-2xl p-8 text-white"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            {[
              { value: '98%', label: 'Customer Satisfaction' },
              { value: '50K+', label: 'Products' },
              { value: '24/7', label: 'AI Assistant' },
              { value: '10M+', label: 'Recommendations' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-white/90">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Features;