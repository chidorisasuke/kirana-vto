// src/pages/ForArtisansPage.jsx
import React from 'react';
import './ForArtisansPage.css';

// Import komponen yang sudah ada (RE-USE)
// import Navbar from '../Navbar';
// import UploadSection from '../UploadSection';
// import Footer from '../Footer';

const ForArtisansPage = () => {
  return (
    <div className="artisan-page-wrapper">
      
      {/* OPSIONAL: Uncomment jika ingin menggunakan Navbar */}
      {/* <Navbar /> */}

      {/* --- BAGIAN 1: HERO --- */}
      <section className="hero-artisan text-white text-center">
        <div className="hero-content">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Ubah Karyamu Menjadi Aset Digital.
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Jangkau ribuan desainer global dan dapatkan royalti pasif. 
            Anda fokus berkarya, kami yang urus distribusinya.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#upload" className="btn-cta">
              Mulai Unggah
            </a>
            <a href="#how-it-works" className="btn-cta-outline">
              Lihat Cara Kerja
            </a>
          </div>
        </div>
      </section>

      {/* --- BAGIAN 2: CARA KERJA --- */}
      <section id="how-it-works" className="how-it-works-artisan">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Hanya 3 Langkah Mudah
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 text-white max-w-6xl mx-auto">
            
            {/* Langkah 1 */}
            <div className="step-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl text-center border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="step-icon text-5xl mb-4">
                <svg className="w-16 h-16 mx-auto text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">1. Daftar Akun</h3>
              <p className="text-gray-300 leading-relaxed">
                Buat akun mitra Anda secara gratis. Hanya butuh 2 menit.
              </p>
            </div>
            
            {/* Langkah 2 */}
            <div className="step-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl text-center border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="step-icon text-5xl mb-4">
                <svg className="w-16 h-16 mx-auto text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">2. Unggah Karyamu</h3>
              <p className="text-gray-300 leading-relaxed">
                Unggah foto karya terbaik Anda. Kami akan meninjau kualitasnya.
              </p>
            </div>

            {/* Langkah 3 */}
            <div className="step-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl text-center border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="step-icon text-5xl mb-4">
                <svg className="w-16 h-16 mx-auto text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">3. Dapatkan Bayaran</h3>
              <p className="text-gray-300 leading-relaxed">
                Terima royalti setiap kali karya Anda dilisensikan oleh desainer.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* --- BAGIAN 3: UPLOAD SECTION (RE-USE) --- */}
      <div id="upload">
        {/* Uncomment komponen UploadSection yang sudah ada */}
        {/* <UploadSection /> */}
        
        {/* PLACEHOLDER - Hapus ini setelah UploadSection diimport */}
        <div className="upload-placeholder" style={{backgroundColor: '#0B132B', padding: '4rem 0', textAlign: 'center'}}>
          <div className="container mx-auto px-6">
            <h2 className="text-4xl font-bold text-white mb-4">Upload Section</h2>
            <p className="text-gray-300">Uncomment komponen &lt;UploadSection /&gt; di atas</p>
          </div>
        </div>
      </div>

      {/* --- BAGIAN 4: FOOTER (RE-USE) --- */}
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

export default ForArtisansPage;