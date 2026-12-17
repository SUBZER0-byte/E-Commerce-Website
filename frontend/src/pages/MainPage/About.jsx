import { motion } from "framer-motion";
import { Users, Target, Globe, Heart } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'AI Research Lead',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop',
      desc: '10+ years in machine learning'
    },
    {
      name: 'Michael Chen',
      role: 'Product Director',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      desc: 'E-commerce expert'
    },
    {
      name: 'Emma Davis',
      role: 'UX/UI Designer',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop',
      desc: 'Award-winning designer'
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

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 font-[Inter] py-12"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div 
          className="text-center py-12"
          variants={itemVariants}
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-500 to-gray-700 bg-clip-text text-transparent"
            variants={itemVariants}
          >
            About E-ShopAI
          </motion.h1>
          <motion.p 
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed"
            variants={itemVariants}
          >
            We're revolutionizing online shopping with artificial intelligence, 
            creating personalized experiences that make every purchase perfect.
          </motion.p>
        </motion.div>

        {/* Mission Section */}
        <motion.div 
          className="py-8"
          variants={containerVariants}
        >
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
            variants={itemVariants}
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  At E-ShopAI, we believe shopping should be intelligent, personalized, and enjoyable. 
                  We combine cutting-edge AI technology with deep e-commerce expertise to create 
                  a platform that understands what you want, often before you do.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our AI algorithms analyze billions of data points to deliver recommendations 
                  that feel personal, relevant, and timely. We're not just another shopping 
                  platform - we're your personal shopping assistant.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl">
                  <Target className="w-8 h-8 text-gray-600 mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">Our Vision</h3>
                  <p className="text-gray-600 text-sm">To make AI-powered shopping accessible to everyone</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl">
                  <Users className="w-8 h-8 text-gray-600 mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">Our Team</h3>
                  <p className="text-gray-600 text-sm">50+ experts in AI and e-commerce</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-green-50 p-6 rounded-xl">
                  <Globe className="w-8 h-8 text-gray-600 mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">Global Reach</h3>
                  <p className="text-gray-600 text-sm">Serving customers in 50+ countries</p>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-gray-50 p-6 rounded-xl">
                  <Heart className="w-8 h-8 text-gray-600 mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">Customer Love</h3>
                  <p className="text-gray-600 text-sm">98% satisfaction rate</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Team Section */}
        <motion.div 
          className="py-12"
          variants={containerVariants}
        >
          <motion.h2 
            className="text-3xl font-bold text-center text-gray-800 mb-12"
            variants={itemVariants}
          >
            Meet Our Team
          </motion.h2>
          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="h-48 bg-gray-200">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-gray-600 font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Values Section */}
        <motion.div 
          className="py-8"
          variants={containerVariants}
        >
          <motion.div 
            className="bg-gradient-to-r from-gray-600 to-gray-700 rounded-2xl p-8 text-white"
            variants={itemVariants}
          >
            <h2 className="text-3xl font-bold text-center mb-8">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-4">🤖</div>
                <h3 className="text-xl font-semibold mb-3">AI Innovation</h3>
                <p className="text-white/90">Pushing the boundaries of what AI can do for shopping</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">❤️</div>
                <h3 className="text-xl font-semibold mb-3">Customer First</h3>
                <p className="text-white/90">Your satisfaction is our ultimate goal</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-semibold mb-3">Continuous Improvement</h3>
                <p className="text-white/90">Always learning, always getting better</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;