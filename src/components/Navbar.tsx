import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, ArrowRightLeft } from 'lucide-react';
import Logo from './Logo';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { FORM_LINK } from '../config';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { userType, setUserType } = useUser();

  const isBrand = userType === 'brand';
  const switchLabel = isBrand ? 'Switch to Creator' : 'Switch to Brand';

  const toggleUserType = () => {
    setUserType(isBrand ? 'creator' : 'brand');
  };

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/#services' },
    { name: 'Join Creator Network', href: FORM_LINK, isExternal: true },
  ];

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('/#')) {
      if (location.pathname === '/') {
        e.preventDefault();
        const id = href.replace('/#', '');
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 w-full bg-white/90 dark:bg-[#050B14]/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex justify-between h-20 items-center">

            {/* LOGO */}
            <Link to="/">
              <Logo className="w-10 h-10 md:w-12 md:h-12" />
            </Link>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex md:items-center md:space-x-8">

              {navigation.map((item) => (
                item.isExternal ? (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white font-medium transition"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white font-medium transition"
                  >
                    {item.name}
                  </Link>
                )
              ))}

              {/* 🔥 APPLY NOW CTA */}
              <a
                href={FORM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-lg font-semibold text-white bg-gradient-to-r from-orange-500 to-yellow-500 shadow-lg hover:scale-105 hover:shadow-orange-500/40 transition-all duration-300"
              >
                Apply Now
              </a>

              {/* SWITCH + THEME */}
              <div className="flex items-center space-x-3 border-l pl-6">

                <button
                  onClick={toggleUserType}
                  className="flex items-center space-x-2 text-sm border px-3 py-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition"
                >
                  <ArrowRightLeft size={14} />
                  <span>{switchLabel}</span>
                </button>

                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition"
                >
                  {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

              </div>

            </div>

            {/* MOBILE BUTTONS */}
            <div className="flex md:hidden items-center space-x-2">

              <button onClick={toggleTheme}>
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>

            </div>

          </div>

        </div>

        {/* MOBILE MENU */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#0B0F19] border-t">

            <div className="p-4 space-y-3">

              {navigation.map((item) => (
                item.isExternal ? (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-gray-700 dark:text-gray-300 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={(e) => handleScroll(e, item.href)}
                    className="block text-gray-700 dark:text-gray-300 font-medium"
                  >
                    {item.name}
                  </Link>
                )
              ))}

              {/* MOBILE APPLY */}
              <a
                href={FORM_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-orange-500 to-yellow-500"
              >
                Apply Now
              </a>

            </div>

          </div>
        )}
      </nav>
    </>
  );
}