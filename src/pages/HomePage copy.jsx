import React from 'react';
import { useNavigate } from 'react-router-dom'; // Gunakan hook useNavigate

// 1. Impor semua komponen section
// (Saya asumsikan semua komponen ada di folder '../components/')
import CaraKerjaSection from '../components/CaraKerja.jsx';
import BatikSlider from '../components/BatikSlider.jsx';
import AndaSeorangSection from '../AndaSeorangSection.jsx'; // (Pindahkan ini ke components jika bisa)
import UploadSection from '../components/UploadSection.jsx'; // <-- Diimpor
import Footer from '../components/Footer.jsx';           // <-- Diimpor

// 2. Impor semua aset batik (ini sudah benar)
import HomepageModels from '../assets/modelHomepage.png';
import BatikBunga1 from '../assets/OIP (1).webp';
import BatikBunga2 from '../assets/OIP (2).webp';
import BatikBunga3 from '../assets/OIP (3).webp';
import BatikBunga4 from '../assets/OIP (4).webp';
import BatikBunga5 from '../assets/OIP (5).webp';
import BatikBunga6 from '../assets/OIP (6).webp';
import BatikBunga7 from '../assets/OIP (7).webp';
import BatikBunga8 from '../assets/OIP (8).webp';
import BatikBunga9 from '../assets/OIP (9).webp';
import BatikBunga10 from '../assets/OIP (10).webp';
import BatikBunga11 from '../assets/OIP (11).webp';
import BatikBunga12 from '../assets/OIP (12).webp';

// ====================================================================
// =================== KOMPONEN HOMEPAGE (TIDAK BERUBAH) ==============
// ====================================================================
const Homepage = () => {
    const navigate = useNavigate();
    
    const navLinks = [
        { name: 'Cara Kerja', href: '#cara-kerja' }, // Tautkan ke ID
        { name: 'Galeri Aset', href: '#' },
        { name: 'Untuk Desainer', href: '#' },
        { name: 'Untuk Perajin', href: '#' },
    ];
    
    // 4. Buat fungsi navigasi yang baru
    const navigateTo = (page) => {
      if (page === 'vto') {
        navigate('/vto'); // Ini akan memindahkan pengguna ke halaman VTO
      }
      window.scrollTo(0, 0); 
    };
    
      // PERBAIKAN: `patterns` dipindahkan ke sini
    const patterns = [
        { id: 1, name: 'Batik Bunga 1', image: BatikBunga1 },
        { id: 2, name: 'Batik Bunga 2', image: BatikBunga2 },
        { id: 3, name: 'Batik Bunga 3', image: BatikBunga3 },
        { id: 4, name: 'Batik Bunga 4', image: BatikBunga4 },
        { id: 5, name: 'Batik Bunga 5', image: BatikBunga5 },
        { id: 6, name: 'Batik Bunga 6', image: BatikBunga6 },
        { id: 7, name: 'Batik Bunga 7', image: BatikBunga7 },
        { id: 8, name: 'Batik Kawung', image: BatikBunga8 },
        { id: 9, name: 'Batik Bunga 9', image: BatikBunga9 },
        { id: 10, name: 'Batik Bunga 10', image: BatikBunga10 },
        { id: 11, name: 'Batik Bunga 11', image: BatikBunga11 },
        { id: 12, name: 'Batik Bunga 12', image: BatikBunga12 },
    ];
    
    return (
      // Kontainer utama dengan layout layer
      <div className="relative min-h-screen w-full overflow-hidden font-sans">
        
        {/* Layer DASAR (Gradien Biru) */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-biru-dongker to-biru-muda" />
  
        {/* Layer 1 (Gambar Model) */}
        <div className="absolute bottom-0 right-0 z-10 w-full md:w-3/5 lg:w-1/2 max-w-3xl">
          <img 
            src={HomepageModels} 
            alt="Models wearing batik" 
            className="w-full h-auto object-contain"
            // Fallback jika gambar Anda gagal dimuat
            onError={(e) => { e.target.src = 'https://placehold.co/800x1000/ffffff/9ca3af?text=Gambar+Model'; }}
          />
        </div>
  
        {/* Layer 2 (Efek Kabut) */}
        <div className="absolute bottom-0 left-0 right-0 h-2/5 z-20 bg-gradient-to-t from-abu via-abu/25 to-transparent" />
  
        {/* Layer 3 (UI: Navbar & Teks) */}
        <div className="relative z-30 min-h-screen flex flex-col text-white">
          
          {/* --- Navbar --- */}
          <header className="w-full p-6 md:p-8 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-white">KIRANA</h1>
            {/* Nav Links - Desktop */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-medium text-white/90 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button className="text-sm font-medium border-2 border-white rounded-lg px-5 py-2 hover:bg-white hover:text-biru-dongker transition-all">
                Masuk
              </button>
            </nav>
            {/* Nav Links - Mobile (Hamburger) */}
            <div className="md:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </div>
          </header>
  
          {/* --- Hero Section --- */}
          <main className="flex-1 flex items-center p-6 md:p-8">
            <div className="max-w-xl">
              <h2 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                Cipta Kriya Anda dalam Ruang Augmentasi
              </h2>
              <p className="mt-6 text-lg text-white/90 max-w-lg">
                Platform Co-Creation Kriya Berbasis AI & AR. Reka Cipta Karyamu Langsung dengan Perajin.
              </p>
              
              {/* Tombol Aksi */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button 
                  // INI ADALAH TOMBOL NAVIGASI KITA
                  onClick={() => navigateTo('vto')}
                  className="bg-orange text-white font-bold px-8 py-4 rounded-lg text-lg shadow-lg hover:bg-opacity-90 transition-all"
                >
                  Mulai Mendesain
                </button>
                <button className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-white hover:text-biru-dongker transition-all">
                  Jelajahi Aset Pustaka
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  
    // 5. Ini adalah 'return' dari halaman homepage
    return (
        <div>
          {/* Kirim fungsi navigateTo ke BatikSlider */}
          <BatikSlider navigateTo={navigateTo} />
          
          {/* Kirim data patterns ke CaraKerjaSection */}
          <CaraKerjaSection patterns={patterns} />
          
          <AndaSeorangSection />
          
          {/* Gunakan UploadSection (yang berisi FileUploader) */}
          <UploadSection /> 
          
          <Footer /> 
        </div>
      );
};

export default Homepage;