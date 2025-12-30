import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';

export function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { email, password, isLogin });
  };

  const handleGoogleSignIn = () => {
    console.log('Google sign in');
  };

  return (
    <div className="flex flex-col justify-center h-full px-6 sm:px-8 lg:px-10 py-6 sm:py-8 max-w-md mx-auto w-full">
      {/* Header */}
      <div className="mb-5 sm:mb-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl sm:text-3xl text-emerald-50 mb-1">
            {isLogin ? 'Welcome Back' : 'Join Us'}
          </h1>
          <p className="text-emerald-300 text-xs sm:text-sm">
            {isLogin ? 'Login to continue your journey' : 'Start your growth journey today'}
          </p>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 sm:mb-6 bg-emerald-950/50 p-1.5 rounded-xl">
        <button
          onClick={() => setIsLogin(true)}
          className="relative flex-1 py-2.5 px-3 sm:px-4 rounded-lg transition-all duration-300"
        >
          {isLogin && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg shadow-lg"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className={`relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm ${
            isLogin ? 'text-white' : 'text-emerald-400'
          }`}>
            <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Login
          </span>
        </button>
        <button
          onClick={() => setIsLogin(false)}
          className="relative flex-1 py-2.5 px-3 sm:px-4 rounded-lg transition-all duration-300"
        >
          {!isLogin && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg shadow-lg"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span className={`relative z-10 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm ${
            !isLogin ? 'text-white' : 'text-emerald-400'
          }`}>
            <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Sign Up
          </span>
        </button>
      </div>

      {/* Google Sign In */}
      <motion.button
        onClick={handleGoogleSignIn}
        className="w-full py-2.5 sm:py-3 px-4 mb-4 sm:mb-5 bg-white hover:bg-gray-50 text-gray-800 text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 sm:gap-3 transition-all duration-300 shadow-md hover:shadow-lg"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        <span className="hidden sm:inline">Continue with Google</span>
        <span className="sm:hidden">Google Sign In</span>
      </motion.button>

      <div className="flex items-center gap-3 mb-4 sm:mb-5">
        <div className="flex-1 h-px bg-emerald-700"></div>
        <span className="text-emerald-400 text-xs">or</span>
        <div className="flex-1 h-px bg-emerald-700"></div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 text-xs sm:text-sm bg-emerald-950/50 border border-emerald-700 text-emerald-50 placeholder-emerald-500 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
            required
          />
        </div>

        {/* Password */}
        <div className="relative">
          <Lock className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 sm:pl-11 pr-10 sm:pr-11 py-2.5 sm:py-3 text-xs sm:text-sm bg-emerald-950/50 border border-emerald-700 text-emerald-50 placeholder-emerald-500 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            {showPassword ? <EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
          </button>
        </div>

        {/* Confirm Password (Sign Up only) */}
        {!isLogin && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="relative"
          >
            <Lock className="absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full pl-10 sm:pl-11 pr-3 sm:pr-4 py-2.5 sm:py-3 text-xs sm:text-sm bg-emerald-950/50 border border-emerald-700 text-emerald-50 placeholder-emerald-500 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
              required
            />
          </motion.div>
        )}

        {/* Forgot Password */}
        {isLogin && (
          <div className="flex justify-end">
            <button
              type="button"
              className="text-emerald-400 hover:text-emerald-300 transition-colors text-xs sm:text-sm"
            >
              Forgot password?
            </button>
          </div>
        )}

        {/* Submit Button */}
        <motion.button
          type="submit"
          className="w-full py-3 sm:py-3.5 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 mt-5 sm:mt-6"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isLogin ? (
            <>
              <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Login
            </>
          ) : (
            <>
              <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Sign Up
            </>
          )}
        </motion.button>
      </form>

      {/* Footer */}
      <p className="text-center text-emerald-400 mt-4 sm:mt-5 text-xs sm:text-sm">
        {isLogin ? "Don't have an account? " : "Already have an account? "}
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-emerald-300 hover:text-emerald-200 underline"
        >
          {isLogin ? 'Sign up' : 'Login'}
        </button>
      </p>
    </div>
  );
}