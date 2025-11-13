import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css'; // Kita akan buat file CSS ini

// Impor ikon dari react-icons (pastikan Anda sudah `npm install react-icons`)
import {
  FiGrid, FiRepeat, FiPocket, FiTarget, FiPieChart, FiBarChart2, FiSettings,
  FiHelpCircle, FiLogOut, FiChevronLeft, FiChevronRight, FiSun, FiMoon
} from 'react-icons/fi';

// Logo placeholder (ganti dengan logo Anda)
const LogoIcon = () => (
  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118L2.98 9.11c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

// --- Data untuk Link Navigasi ---
const mainNavLinks = [
  { icon: <FiGrid size={20} />, text: 'Dashboard', path: '/' },
  { icon: <FiRepeat size={20} />, text: 'Transactions', path: '/transactions' },
  { icon: <FiPocket size={20} />, text: 'Wallet', path: '/wallet' },
  { icon: <FiTarget size={20} />, text: 'Goals', path: '/goals' },
  { icon: <FiPieChart size={20} />, text: 'Budget', path: '/budget' },
  { icon: <FiBarChart2 size={20} />, text: 'Analytics', path: '/analytics' },
  { icon: <FiSettings size={20} />, text: 'Settings', path: '/settings' },
];

const bottomNavLinks = [
  { icon: <FiHelpCircle size={20} />, text: 'Help', path: '/help' },
  { icon: <FiLogOut size={20} />, text: 'Log Out', path: '/logout' },
];

// --- Komponen Utama Navbar ---
const Navbar = ({ isExpanded, setIsExpanded }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Menggunakan react-router-dom untuk navigasi
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (path) => {
    navigate(path);
  };

  return (
    <aside className={`navbar-wrapper h-screen fixed top-0 transition-all duration-300 ${isExpanded ? 'w-64' : 'w-20'}`}>
      <nav className="h-full flex flex-col p-4">
        
        {/* Bagian Atas: Logo & Tombol Toggle */}
        <div className="flex items-center justify-between mb-8">
          <div className={`flex items-center gap-3 overflow-hidden ${isExpanded ? 'w-full' : 'w-0'}`}>
            <LogoIcon />
            <span className="font-bold text-xl text-white whitespace-nowrap">KIRANA</span>
          </div>
          <button 
            onClick={() => setIsExpanded(!isExpanded)} 
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
          >
            {isExpanded ? <FiChevronLeft size={20} /> : <FiChevronRight size={20} />}
          </button>
        </div>

        {/* Bagian Tengah: Link Navigasi Utama */}
        <ul className="flex-1 space-y-2 nav-list overflow-y-auto">
          {mainNavLinks.map((item) => (
            <NavItem
              key={item.text}
              item={item}
              isActive={location.pathname === item.path}
              isExpanded={isExpanded}
              onClick={() => handleNavClick(item.path)}
            />
          ))}
        </ul>

        {/* Bagian Bawah: Bantuan, Logout, & Theme Toggle */}
        <div className="border-t border-white/10 pt-4">
          <ul className="space-y-2">
            {bottomNavLinks.map((item) => (
              <NavItem
                key={item.text}
                item={item}
                isActive={location.pathname === item.path}
                isExpanded={isExpanded}
                onClick={() => handleNavClick(item.path)}
              />
            ))}
          </ul>
          
          {/* Theme Toggle */}
          <div className={`flex items-center rounded-full p-1.5 mt-4 transition-colors ${isExpanded ? 'bg-white/10' : 'bg-transparent'}`}>
            <button 
              onClick={() => setIsDarkMode(true)} 
              className={`theme-toggle p-2 rounded-full ${isDarkMode ? 'bg-orange-600 text-white' : 'text-gray-400'}`}
              aria-label="Dark Mode"
            >
              <FiMoon size={18} />
            </button>
            <button 
              onClick={() => setIsDarkMode(false)} 
              className={`theme-toggle p-2 rounded-full ${!isDarkMode ? 'bg-orange-600 text-white' : 'text-gray-400'}`}
              aria-label="Light Mode"
            >
              <FiSun size={18} />
            </button>
          </div>

        </div>
      </nav>
    </aside>
  );
};

// --- Komponen Sub-Item Navigasi ---
const NavItem = ({ item, isActive, isExpanded, onClick }) => {
  return (
    <li>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          onClick();
        }}
        className={`
          nav-item flex items-center p-3 rounded-lg transition-all
          ${isActive 
            ? 'bg-orange-600 text-white font-semibold shadow-lg shadow-orange-600/30' 
            : 'text-gray-300 hover:bg-white/10'}
        `}
      >
        <div className="icon-wrapper">{item.icon}</div>
        <span className={`text-sm ml-4 transition-opacity duration-200 ${isExpanded ? 'opacity-100' : 'opacity-0'}`}>
          {item.text}
        </span>
      </a>
    </li>
  );
};

export default Navbar;