import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

// Komponen 'MainLayout' ini akan membungkus halaman Anda
const MainLayout = () => {
  // State untuk expand/collapse dipindahkan ke sini
  // agar 'MainLayout' bisa memberi tahu 'main content' untuk bergeser
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="bg-gray-100"> {/* Latar belakang abu-abu muda untuk konten */}
      
      {/* 1. Navbar (Sidebar) */}
      <Navbar isExpanded={isExpanded} setIsExpanded={setIsExpanded} />

      {/* 2. Konten Halaman Utama */}
      <main 
        className={`
          flex-1 overflow-y-auto transition-all duration-300
          ${isExpanded ? 'ml-64' : 'ml-20'}
        `}
        style={{ minHeight: '100vh' }}
      >
        {/* <Outlet /> adalah tempat halaman Anda (misal: Homepage) akan dirender */}
        <Outlet /> 
      </main>
    </div>
  );
};

export default MainLayout;