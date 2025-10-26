import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, MessageCircle, Users, Phone, Video, Camera, Mic } from 'lucide-react';

const LandingPage: React.FC = () => {
  const [isHovered, setIsHovered] = useState<string | null>(null);

  const features = [
    {
      icon: MessageCircle,
      title: 'Real-time Chat',
      description: 'Instant messaging with beautiful typography and smooth animations',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Code,
      title: 'Code Sharing',
      description: 'Share code snippets with syntax highlighting and live collaboration',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Camera,
      title: 'Media Sharing',
      description: 'Send photos, videos, and voice messages seamlessly',
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: Phone,
      title: 'Voice & Video Calls',
      description: 'Make crystal clear voice and video calls with friends',
      color: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Header */}
      <nav className="glass-effect p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Code className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">CodeShare</h1>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/auth'}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
          >
            Get Started
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
            Chat, Code, and
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Collaborate</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            The ultimate WhatsApp-like platform for developers. Share code snippets, chat with friends, 
            and collaborate in real-time with beautiful fonts and smooth animations.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = '/auth'}
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300"
          >
            Start Coding Together
          </motion.button>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setIsHovered(feature.title)}
              onMouseLeave={() => setIsHovered(null)}
              className="glass-effect p-6 rounded-2xl cursor-pointer transition-all duration-300 hover:scale-105"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-4 mx-auto`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 text-center">{feature.title}</h3>
              <p className="text-gray-300 text-center leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* How it Works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="glass-effect p-8 rounded-2xl">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Sign Up</h3>
              <p className="text-gray-300">Just enter your name and upload a profile picture. We'll generate your unique ID code automatically.</p>
            </div>
            
            <div className="glass-effect p-8 rounded-2xl">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Share Your ID</h3>
              <p className="text-gray-300">Share your unique ID code with friends so they can find and chat with you instantly.</p>
            </div>
            
            <div className="glass-effect p-8 rounded-2xl">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-rose-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">Start Collaborating</h3>
              <p className="text-gray-300">Chat, share code, send media files, and make voice/video calls with your developer friends.</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="glass-effect p-6 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-300">© 2024 CodeShare. Built for developers, by developers.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
