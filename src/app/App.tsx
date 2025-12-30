import { FallingLeaves } from './components/FallingLeaves';
import { AuthForm } from './components/AuthForm';
import { QuotesCarousel } from './components/QuotesCarousel';
import { Navbar } from './components/Navbar';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? 'dark' : ''}>
      {/* Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="min-h-[calc(100vh-3rem)] bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 dark:from-emerald-950 dark:via-emerald-900 dark:to-teal-950 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        {/* Animated falling leaves background */}
        <FallingLeaves />

        {/* Vibrant accent glow effects */}
        <div className="fixed top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="fixed bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        {/* Main card container */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-4xl"
        >
          <div className="bg-emerald-900/40 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-emerald-700/30">
            {/* Decorative top border */}
            <div className="h-1 sm:h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500"></div>
            
            <div className="grid md:grid-cols-2">
              {/* Left side - Auth Form */}
              <div className="bg-emerald-900/60 backdrop-blur-sm min-h-[500px] sm:min-h-[600px]">
                <AuthForm />
              </div>

              {/* Right side - Quotes Carousel */}
              <div className="hidden md:block min-h-[600px]">
                <QuotesCarousel />
              </div>
            </div>

            {/* Mobile Quotes Section - appears below form on mobile */}
            <div className="md:hidden min-h-[300px]">
              <QuotesCarousel />
            </div>
          </div>

          {/* Floating decorative elements */}
          <motion.div
            className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full blur-sm opacity-60"
            animate={{
              y: [0, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          ></motion.div>
          
          <motion.div
            className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-10 h-10 sm:w-14 sm:h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full blur-sm opacity-60"
            animate={{
              y: [0, 10, 0],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          ></motion.div>
        </motion.div>
      </div>
    </div>
  );
}