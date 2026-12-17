import { motion } from "framer-motion";
import { CreditCard, Truck, Lock, Shield, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const steps = [
    { number: 1, title: 'Shipping', description: 'Address & delivery' },
    { number: 2, title: 'Payment', description: 'Payment method' },
    { number: 3, title: 'Review', description: 'Order summary' }
  ];

  const aiSuggestions = [
    "Save $15 with express shipping",
    "Recommended: Add insurance for $9.99",
    "Use code AI25 for 25% off your first order",
    "Pay in 4 interest-free installments available"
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

  const handlePlaceOrder = () => {
    // Simulate order placement
    setTimeout(() => {
      navigate('/order-confirmation');
    }, 1500);
  };

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 font-[Inter] py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your purchase with AI assistance</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <motion.div 
              className="bg-white rounded-xl shadow-sm p-6 mb-6"
              variants={itemVariants}
            >
              <div className="flex justify-between relative">
                {steps.map((s, idx) => (
                  <div key={s.number} className="flex flex-col items-center z-10">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all ${
                      step >= s.number 
                        ? 'bg-gradient-to-r from-gray-500 to-gray-700 text-white' 
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      {step > s.number ? '✓' : s.number}
                    </div>
                    <span className={`text-sm font-medium ${
                      step >= s.number ? 'text-gray-800' : 'text-gray-400'
                    }`}>
                      {s.title}
                    </span>
                    <span className="text-xs text-gray-500">{s.description}</span>
                  </div>
                ))}
                <div className="absolute top-5 left-10 right-10 h-0.5 bg-gray-200 -z-10">
                  <div 
                    className="h-full bg-gradient-to-r from-gray-500 to-gray-700 transition-all duration-300"
                    style={{ width: `${(step - 1) * 50}%` }}
                  />
                </div>
              </div>
            </motion.div>

            {/* AI Assistant Banner */}
            <motion.div 
              className="bg-gradient-to-r from-gray-500 to-gray-700 rounded-xl p-6 text-white mb-6"
              variants={itemVariants}
            >
              <div className="flex items-center">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">AI Checkout Assistant</h3>
                  <p className="text-white/90">I've optimized your order for maximum savings!</p>
                </div>
                <button className="bg-white text-gray-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors">
                  View Tips
                </button>
              </div>
            </motion.div>

            {/* Step Content */}
            <motion.div 
              className="space-y-6"
              variants={containerVariants}
            >
              {step === 1 && (
                <>
                  {/* Shipping Address */}
                  <motion.div 
                    className="bg-white rounded-xl shadow-sm p-6"
                    variants={itemVariants}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Shipping Address</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        placeholder="First Name"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                      />
                      <input 
                        type="text" 
                        placeholder="Last Name"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                      />
                      <input 
                        type="text" 
                        placeholder="Address"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 md:col-span-2"
                      />
                      <input 
                        type="text" 
                        placeholder="City"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                      />
                      <input 
                        type="text" 
                        placeholder="Zip Code"
                        className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                      />
                    </div>
                  </motion.div>

                  {/* Delivery Options */}
                  <motion.div 
                    className="bg-white rounded-xl shadow-sm p-6"
                    variants={itemVariants}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Delivery Options</h3>
                    <div className="space-y-3">
                      {[
                        { type: 'standard', price: 'Free', time: '5-7 business days', recommended: false },
                        { type: 'express', price: '$9.99', time: '2-3 business days', recommended: true },
                        { type: 'overnight', price: '$24.99', time: 'Next business day', recommended: false }
                      ].map((option, idx) => (
                        <label key={idx} className="flex items-center justify-between p-4 border rounded-lg hover:border-gray-500 cursor-pointer">
                          <div className="flex items-center">
                            <input 
                              type="radio" 
                              name="delivery" 
                              defaultChecked={option.recommended}
                              className="w-4 h-4 text-gray-600"
                            />
                            <div className="ml-4">
                              <div className="flex items-center">
                                <span className="font-medium">{option.type.charAt(0).toUpperCase() + option.type.slice(1)}</span>
                                {option.recommended && (
                                  <span className="ml-2 text-xs bg-gradient-to-r from-gray-500 to-gray-700 text-white px-2 py-1 rounded-full">
                                    AI Recommended
                                  </span>
                                )}
                              </div>
                              <span className="text-sm text-gray-600">{option.time}</span>
                            </div>
                          </div>
                          <span className="font-semibold">{option.price}</span>
                        </label>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}

              {step === 2 && (
                <>
                  {/* Payment Method */}
                  <motion.div 
                    className="bg-white rounded-xl shadow-sm p-6"
                    variants={itemVariants}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Payment Method</h3>
                    <div className="space-y-4 mb-6">
                      {['card', 'paypal', 'applepay'].map((method) => (
                        <label key={method} className="flex items-center p-4 border rounded-lg hover:border-gray-500 cursor-pointer">
                          <input 
                            type="radio" 
                            name="payment" 
                            value={method}
                            checked={paymentMethod === method}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-4 h-4 text-gray-600"
                          />
                          <div className="ml-4 flex items-center">
                            {method === 'card' && <CreditCard className="w-6 h-6 text-gray-600 mr-3" />}
                            {method === 'paypal' && <div className="w-6 h-6 bg-blue-500 text-white rounded flex items-center justify-center mr-3">P</div>}
                            {method === 'applepay' && <div className="w-6 h-6 bg-black text-white rounded flex items-center justify-center mr-3">A</div>}
                            <span className="font-medium">
                              {method === 'card' && 'Credit Card'}
                              {method === 'paypal' && 'PayPal'}
                              {method === 'applepay' && 'Apple Pay'}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>

                    {/* Card Details */}
                    {paymentMethod === 'card' && (
                      <div className="space-y-4">
                        <input 
                          type="text" 
                          placeholder="Card Number"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                        />
                        <div className="grid md:grid-cols-2 gap-4">
                          <input 
                            type="text" 
                            placeholder="MM/YY"
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                          />
                          <input 
                            type="text" 
                            placeholder="CVC"
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>

                  {/* Security */}
                  <motion.div 
                    className="bg-white rounded-xl shadow-sm p-6"
                    variants={itemVariants}
                  >
                    <div className="flex items-center text-green-600 mb-4">
                      <Shield className="w-6 h-6 mr-3" />
                      <div>
                        <h3 className="font-semibold">Secure Payment</h3>
                        <p className="text-sm text-gray-600">Your payment is encrypted and secure</p>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}

              {step === 3 && (
                <>
                  {/* Order Review */}
                  <motion.div 
                    className="bg-white rounded-xl shadow-sm p-6"
                    variants={itemVariants}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Order Review</h3>
                    <div className="space-y-4">
                      {[
                        { name: 'Wireless Headphones', qty: 1, price: 299.99 },
                        { name: 'Smart Watch', qty: 2, price: 249.99 },
                        { name: 'Laptop Backpack', qty: 1, price: 89.99 }
                      ].map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-3 border-b">
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-gray-600">Qty: {item.qty}</div>
                          </div>
                          <div className="font-semibold">${(item.price * item.qty).toFixed(2)}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Terms */}
                  <motion.div 
                    className="bg-white rounded-xl shadow-sm p-6"
                    variants={itemVariants}
                  >
                    <label className="flex items-start">
                      <input 
                        type="checkbox" 
                        checked={agreeToTerms}
                        onChange={(e) => setAgreeToTerms(e.target.checked)}
                        className="w-4 h-4 text-gray-600 mt-1 mr-3"
                      />
                      <div>
                        <span className="font-medium">I agree to the Terms of Service and Privacy Policy</span>
                        <p className="text-sm text-gray-600 mt-1">
                          By placing your order, you agree to our terms and conditions. Your data is protected by our privacy policy.
                        </p>
                      </div>
                    </label>
                  </motion.div>
                </>
              )}

              {/* Navigation Buttons */}
              <motion.div 
                className="flex justify-between"
                variants={itemVariants}
              >
                {step > 1 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="px-8 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Back
                  </button>
                )}
                {step < 3 ? (
                  <button
                    onClick={() => setStep(step + 1)}
                    className="ml-auto bg-gradient-to-r from-gray-500 to-gray-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-gray-600 hover:to-gray-800 transition-colors"
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    onClick={handlePlaceOrder}
                    disabled={!agreeToTerms}
                    className="ml-auto bg-gradient-to-r from-gray-500 to-gray-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-gray-600 hover:to-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Place Order • $689.97
                  </button>
                )}
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column - Summary */}
          <div>
            <motion.div 
              className="bg-white rounded-xl shadow-sm p-6 sticky top-24"
              variants={itemVariants}
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">$889.96</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-green-600">$9.99</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-semibold">$71.20</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Discount</span>
                  <span className="font-semibold text-green-600">-$50.00</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>$920.15</span>
                  </div>
                  <div className="text-sm text-green-600 text-right mt-1">
                    AI Saved You: $50.00
                  </div>
                </div>
              </div>

              {/* AI Savings Breakdown */}
              <motion.div 
                className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-4 mb-6"
                whileHover={{ scale: 1.02 }}
              >
                <h4 className="font-semibold text-gray-800 mb-3">AI Savings Breakdown</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between">
                    <span className="text-gray-600">Bundle discount</span>
                    <span className="text-green-600 font-semibold">-$25.00</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Promo code</span>
                    <span className="text-green-600 font-semibold">-$15.00</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-600">Free shipping</span>
                    <span className="text-green-600 font-semibold">-$10.00</span>
                  </li>
                </ul>
              </motion.div>

              {/* AI Suggestions */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-800">AI Suggestions</h4>
                {aiSuggestions.map((suggestion, idx) => (
                  <div key={idx} className="flex items-start text-sm">
                    <div className="w-2 h-2 bg-gray-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{suggestion}</span>
                  </div>
                ))}
              </div>

              {/* Security Badges */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-center space-x-6 text-gray-400">
                  <Lock className="w-5 h-5" />
                  <Shield className="w-5 h-5" />
                  <Truck className="w-5 h-5" />
                </div>
                <p className="text-center text-xs text-gray-500 mt-2">
                  256-bit SSL encryption • Secure payment • Trusted by 1M+ customers
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;