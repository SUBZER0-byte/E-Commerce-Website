import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, User as UserIcon, ShoppingBag } from 'lucide-react';
import { motion } from "framer-motion";

const User = () => {
  const navigate = useNavigate()
  const [isSignUpMode, setIsSignUpMode] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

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

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      if (isSignUpMode) {
        alert("Account created successfully! You can now sign in.")
        setIsSignUpMode(false)
        setEmail("")
        setPassword("")
        setUsername("")
        setConfirmPassword("")
      } else {
        // Demo login - navigate to products page
        navigate("/products")
      }
    }, 1500)
  }

  const toggleMode = () => {
    setIsSignUpMode(!isSignUpMode)
    setEmail("")
    setPassword("")
    setUsername("")
    setConfirmPassword("")
  }

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="w-full max-w-md">
        <motion.div 
          className="bg-white rounded-2xl shadow-xl p-8"
          variants={containerVariants}
        >
          {/* Logo */}
          <motion.div 
            className="text-center mb-8"
            variants={itemVariants}
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-gray-500 to-gray-700 rounded-full mb-4">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              {isSignUpMode ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-gray-600 mt-2">
              {isSignUpMode ? "Sign up to start shopping" : "Sign in to your account"}
            </p>
          </motion.div>

          <motion.form 
            onSubmit={handleSubmit} 
            className="space-y-6"
            variants={containerVariants}
          >
            {isSignUpMode && (
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                    placeholder="Enter username"
                    required
                  />
                </div>
              </motion.div>
            )}

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="Enter email"
                  required
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </motion.div>

            {isSignUpMode && (
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                    placeholder="Confirm password"
                    required
                  />
                </div>
              </motion.div>
            )}

            {!isSignUpMode && (
              <motion.div 
                className="flex items-center justify-between"
                variants={itemVariants}
              >
                <label className="flex items-center">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 text-gray-600 rounded focus:ring-gray-500" 
                  />
                  <span className="ml-2 text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-sm text-gray-600 hover:text-gray-800">
                  Forgot password?
                </a>
              </motion.div>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-gray-500 to-gray-700 text-white py-3 rounded-lg font-semibold hover:from-gray-600 hover:to-gray-800 transition-all duration-300 disabled:opacity-70"
              variants={itemVariants}
            >
              {loading ? (isSignUpMode ? 'Creating Account...' : 'Signing In...') : (isSignUpMode ? 'Sign Up' : 'Sign In')}
            </motion.button>
          </motion.form>

          <motion.div 
            className="mt-6 text-center"
            variants={itemVariants}
          >
            <p className="text-gray-600">
              {isSignUpMode ? "Already have an account?" : "Don't have an account?"}
              <button
                onClick={toggleMode}
                className="ml-2 text-gray-600 font-semibold hover:text-gray-800"
              >
                {isSignUpMode ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </motion.div>

          <motion.div 
            className="mt-6 pt-6 border-t border-gray-200 text-center"
            variants={itemVariants}
          >
            <a 
              href="/" 
              className="text-gray-600 hover:text-gray-800 text-sm flex items-center justify-center"
            >
              ← Back to Home
            </a>
          </motion.div>
        </motion.div>

        <motion.p 
          className="text-center text-gray-500 text-sm mt-4"
          variants={itemVariants}
        >
          By signing in, you agree to our Terms of Service and Privacy Policy
        </motion.p>
      </div>
    </motion.div>
  )
}

export default User;