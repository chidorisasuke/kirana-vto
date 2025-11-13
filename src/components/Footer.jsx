import React from 'react';
// Impor file CSS Anda
import './Footer.css';

// --- Ikon SVG untuk Media Sosial ---
// (Menggunakan fill="currentColor" agar bisa di-style via CSS)
const IconFacebook = () => (
  <svg className="social-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z"></path>
  </svg>
);
const IconTwitter = () => (
  <svg className="social-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
  </svg>
);
const IconInstagram = () => (
  <svg className="social-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);
const IconLinkedIn = () => (
  <svg className="social-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);
// --- Akhir Ikon SVG ---


// Data untuk kolom link
const footerLinks = [
  {
    title: 'RESOURCES',
    links: [
      { name: 'Application', href: '#' },
      { name: 'Documentation', href: '#' },
      { name: 'Systems', href: '#' },
      { name: 'FAQ', href: '#' },
    ]
  },
  {
    title: 'PRICING',
    links: [
      { name: 'Overview', href: '#' },
      { name: 'Premium Plans', href: '#' },
      { name: 'Affiliate Program', href: '#' },
      { name: 'Promotions', href: '#' },
    ]
  },
  {
    title: 'COMPANY',
    links: [
      { name: 'About Us', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Partnerships', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press', href: '#' },
    ]
  },
  {
    title: 'SOCIAL',
    links: [
      { name: 'Facebook', href: '#' },
      { name: 'Twitter', href: '#' },
      { name: 'Instagram', href: '#' },
      { name: 'LinkedIn', href: '#' },
    ]
  }
];

// --- Komponen Utama Footer ---
const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="container mx-auto px-4 pt-16">

        {/* === Bagian 1: Subscribe Bar (Glassmorphism) === */}
        <div className="mb-16 p-6 md:p-8 
                        bg-white/10 backdrop-blur-sm 
                        border border-white/20 
                        rounded-2xl 
                        flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <h2 className="text-2xl font-bold text-white text-center md:text-left">
            Subscribe to our news
          </h2>
          <form className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="footer-input 
                         flex-grow 
                         py-3 px-5 
                         rounded-lg 
                         bg-white/10 text-white 
                         border border-white/20 
                         focus:outline-none focus:ring-2 focus:ring-orange-500" 
            />
            {/* Tombol menggunakan warna aksen 'oranye' Anda */}
            <button 
              type="submit" 
              className="py-3 px-6 
                         bg-orange-600 text-white 
                         font-bold rounded-lg 
                         shadow-lg 
                         hover:bg-orange-700 transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* === Bagian 2: Main Footer === */}
        <div className="pb-12">
          
          {/* Baris Judul & Ikon Sosial */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
            <h1 className="text-5xl font-bold text-white">ARTIFEX</h1>
            <div className="flex gap-6">
              <a href="#" aria-label="Facebook"><IconFacebook /></a>
              <a href="#" aria-label="Twitter"><IconTwitter /></a>
              <a href="#" aria-label="Instagram"><IconInstagram /></a>
              <a href="#" aria-label="LinkedIn"><IconLinkedIn /></a>
            </div>
          </div>

          {/* Kolom Link */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerLinks.map((column) => (
              <div key={column.title}>
                <h3 className="font-semibold text-gray-300 mb-4 uppercase tracking-wider">
                  {column.title}
                </h3>
                <ul className="space-y-3">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="text-gray-400 hover:text-white transition-colors">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;