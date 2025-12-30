import React, { useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import logoImg from 'figma:asset/1130195abe7c0d8f7cf48f400de2fd62483925e1.png';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#solutions', label: 'Solutions' },
    { href: '#hardware', label: 'Hardware' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#docs-page', label: 'Docs/API' },
    { href: '#about-page', label: 'About' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-[#2e4328] bg-[#f6f8f6]/95 dark:bg-[#152012]/95 backdrop-blur-md">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 h-12 flex items-center justify-between">
        {/* Left side - Mobile Menu + Logo */}
        <div className="flex items-center gap-3">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#2e4328] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2">
  {/* Orange mountain/triangle icon */}
  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
    <path d="M12 2L2 22h20L12 2z" fill="#ff8c42" stroke="#ff8c42" strokeWidth="1.5" strokeLinejoin="miter"/>
    <path d="M12 8L6 18h12L12 8z" fill="#cc6f33"/>
  </svg>
  <span className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">AFASA</span>
</div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              className="text-[13px] font-medium hover:text-[#53d22d] transition-colors dark:text-gray-300"
              href={link.href}
              onClick={(e) => {
                // Check if this is a page navigation link (docs-page, about-page, etc.)
                const isPageLink = link.href.includes('-page');
                
                if (isPageLink) {
                  // For page links, scroll to top after navigation
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }, 100);
                } else {
                  // Only smooth scroll for section links (not page navigations)
                  const isSectionLink = link.href.startsWith('#') && link.href !== '#home';
                  
                  if (isSectionLink) {
                    // Check if we're on the home page
                    const currentHash = window.location.hash;
                    const isOnHomePage = !currentHash || currentHash === '#home' || currentHash === '#';
                    
                    if (isOnHomePage) {
                      // We're on home page, do smooth scroll
                      e.preventDefault();
                      const targetId = link.href.substring(1); // Remove the #
                      const element = document.getElementById(targetId);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }
                    // If not on home page, let the link navigate normally (will go to home then scroll via App.tsx)
                  }
                }
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-[#2e4328] transition-colors"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Log In - Hidden on mobile */}
          <a 
            href="#auth"
            className="hidden sm:flex items-center justify-center h-7 px-3 rounded-full text-xs font-bold border border-gray-300 dark:border-[#426039] hover:bg-gray-100 dark:hover:bg-[#2e4328] transition-colors"
          >
            Log In
          </a>

          {/* Get Started */}
          <a 
            href="#/app"
            className="flex items-center justify-center h-7 px-3 rounded-full bg-[#53d22d] hover:bg-green-500 text-[#162013] text-xs font-bold transition-all shadow-[0_0_15px_rgba(83,210,45,0.3)] hover:shadow-[0_0_20px_rgba(83,210,45,0.5)]"
          >
            Get Started
          </a>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 dark:border-[#2e4328] bg-[#f6f8f6] dark:bg-[#152012]">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                className="block py-2 text-sm font-semibold hover:text-[#53d22d] transition-colors dark:text-gray-300"
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
