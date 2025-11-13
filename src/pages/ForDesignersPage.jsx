// src/pages/ForDesignersPage.jsx
import React from 'react';
import './ForDesignersPage.css';

// Import komponen yang sudah ada (RE-USE)
// import Navbar from '../Navbar';
// import Footer from '../Footer';

const ForDesignersPage = () => {
  // Data galeri aset - ganti dengan path gambar Anda
  const featuredAssets = [
    { id: 1, name: 'Batik Parang', image: '/path/to/batik1.jpg' },
    { id: 2, name: 'Batik Kawung', image: '/path/to/batik2.jpg' },
    { id: 3, name: 'Tenun Ikat', image: '/path/to/tenun1.jpg' },
    { id: 4, name: 'Batik Mega Mendung', image: '/path/to/batik3.jpg' },
    { id: 5, name: 'Songket', image: '/path/to/songket1.jpg' },
    { id: 6, name: 'Batik Truntum', image: '/path/to/batik4.jpg' },
    { id: 7, name: 'Tenun Flores', image: '/path/to/tenun2.jpg' },
    { id: 8, name: 'Batik Sogan', image: '/path/to/batik5.jpg' },
  ];

  return (
    <div className="designer-page-wrapper">
      
      {/* OPSIONAL: Uncomment jika ingin menggunakan Navbar */}
      {/* <Navbar /> */}

      {/* --- BAGIAN 1: HERO --- */}
      <section className="hero-designer text-white text-center">
        <div className="hero-content">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Akses Ribuan Aset Kriya Terverifikasi.
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Dari motif batik otentik hingga tenun digital, temukan aset yang Anda perlukan untuk proyek komersial atau pribadi Anda.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/vto" className="btn-cta">
              Mulai Mendesain
            </a>
            <a href="#pricing" className="btn-cta-outline">
              Lihat Paket Harga
            </a>
          </div>
        </div>
      </section>

      {/* --- BAGIAN 2: GALERI ASET UNGGULAN --- */}
      <section className="featured-gallery-section">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Galeri Aset Unggulan
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto mb-12">
            {featuredAssets.map((asset) => (
              <div 
                key={asset.id}
                className="gallery-card bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-white/20 hover:border-white/40 transition-all duration-300 cursor-pointer group"
              >
                <div className="aspect-square bg-gradient-to-br from-orange-400 to-red-600 flex items-center justify-center relative overflow-hidden">
                  {/* Placeholder - Ganti dengan <img src={asset.image} alt={asset.name} /> */}
                  <span className="text-white text-sm font-medium">{asset.name}</span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="/galeri" className="btn-cta">
              Jelajahi Galeri Penuh
            </a>
          </div>
        </div>
      </section>

      {/* --- BAGIAN 3: CARA KERJA (ALUR LISENSI) --- */}
      <section className="how-it-works-designer">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Desain dalam 3 Langkah Mudah
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-white max-w-6xl mx-auto">
            
            {/* Langkah 1 */}
            <div className="step-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl text-center border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="step-icon text-5xl mb-4">
                <svg className="w-16 h-16 mx-auto text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">1. Jelajahi Galeri</h3>
              <p className="text-gray-300 leading-relaxed">
                Temukan aset sempurna Anda dari ribuan koleksi terverifikasi.
              </p>
            </div>
            
            {/* Langkah 2 */}
            <div className="step-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl text-center border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="step-icon text-5xl mb-4">
                <svg className="w-16 h-16 mx-auto text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">2. Coba (VTO)</h3>
              <p className="text-gray-300 leading-relaxed">
                Gunakan Studio Co-Creation kami untuk menerapkan aset pada model 3D secara instan.
              </p>
            </div>

            {/* Langkah 3 */}
            <div className="step-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl text-center border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="step-icon text-5xl mb-4">
                <svg className="w-16 h-16 mx-auto text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">3. Lisensikan</h3>
              <p className="text-gray-300 leading-relaxed">
                Unduh aset resolusi tinggi dengan lisensi komersial yang jelas dan aman.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* --- BAGIAN 4: TABEL HARGA --- */}
      <section id="pricing" className="pricing-section">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Paket yang Sesuai Kebutuhan Anda
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            {/* Personal */}
            <div className="pricing-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-2">Personal</h3>
              <div className="price text-4xl font-bold text-white mb-6">
                Gratis
              </div>
              <ul className="text-gray-300 space-y-3 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Akses VTO Terbatas</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Preview Aset</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-red-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Tidak untuk Komersial</span>
                </li>
              </ul>
              <a href="/signup" className="btn-cta-outline block text-center">
                Mulai Gratis
              </a>
            </div>

            {/* Komersial (Recommended) */}
            <div className="pricing-card pricing-card-recommended bg-white/10 backdrop-blur-sm p-8 rounded-2xl border-2 border-orange-500 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Recommended
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Komersial</h3>
              <div className="price text-4xl font-bold text-white mb-1">
                $49<span className="text-lg text-gray-300">/bulan</span>
              </div>
              <p className="text-gray-400 text-sm mb-6">Atau $490/tahun (hemat 17%)</p>
              <ul className="text-gray-300 space-y-3 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Akses VTO Penuh</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Lisensi Komersial</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Unduh Aset HD</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Update Bulanan</span>
                </li>
              </ul>
              <a href="/signup?plan=commercial" className="btn-cta block text-center">
                Mulai Sekarang
              </a>
            </div>

            {/* Enterprise */}
            <div className="pricing-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
              <div className="price text-4xl font-bold text-white mb-6">
                Custom
              </div>
              <ul className="text-gray-300 space-y-3 mb-8">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Semua Fitur Komersial</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Lisensi Tim</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Dukungan Prioritas</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Custom Integration</span>
                </li>
              </ul>
              <a href="/contact" className="btn-cta-outline block text-center">
                Hubungi Kami
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* --- BAGIAN 5: FOOTER (RE-USE) --- */}
      {/* Uncomment komponen Footer yang sudah ada */}
      {/* <Footer /> */}
      
      {/* PLACEHOLDER - Hapus ini setelah Footer diimport */}
      <footer className="footer-placeholder" style={{backgroundColor: '#0B132B', padding: '2rem 0', textAlign: 'center', borderTop: '1px solid #667b8a'}}>
        <div className="container mx-auto px-6">
          <p className="text-gray-400">Uncomment komponen &lt;Footer /&gt; di atas</p>
        </div>
      </footer>

    </div>
  );
};

export default ForDesignersPage;