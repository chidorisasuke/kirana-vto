// src/CoverflowSlider.jsx

import React, { useEffect } from 'react';
import './CoverflowSlider.css'; // Kita akan buat file ini di Langkah 3

// Terima 'navigateTo' agar tombol bisa berfungsi
const CoverflowSlider = ({ navigateTo }) => {

  // LANGKAH 4: Kita akan memuat Swiper (JS & CSS)
  // dan menjalankan skrip inisialisasi Anda di sini.
  useEffect(() => {
    // 1. Buat dan tambahkan Swiper CSS ke <head>
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css';
    link.id = 'swiper-css'; // Beri ID agar bisa dihapus
    document.head.appendChild(link);

    // 2. Buat dan tambahkan Swiper JS ke <body>
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js';
    script.async = true;
    script.id = 'swiper-js'; // Beri ID agar bisa dihapus

    // 3. JALANKAN skrip inisialisasi ANDA setelah Swiper JS selesai dimuat
    script.onload = () => {
      // SALIN-TEMPEL skrip inisialisasi DARI FILE HTML ANDA KE SINI
      // Pastikan 'Swiper' diawali 'window.Swiper'
      const swiperNav = new window.Swiper('.swiper-nav', {
        // --- GANTI DENGAN KONFIGURASI COVERFLOW ANDA DARI VIDEO ---
        // (Ini adalah konfigurasi dari file clod4.html Anda,
        // Anda mungkin perlu menggantinya dengan konfigurasi Coverflow)
        effect: 'coverflow', // <-- Pastikan ini 'coverflow'
        coverflowEffect: {
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
        },
        loop: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        slideToClickedSlide: true,
      });

      const swiperMain = new window.Swiper('.swiper-main', {
        effect: 'fade',
        fadeEffect: { crossFade: true },
        autoplay: { delay: 5000, disableOnInteraction: false },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        speed: 800,
        loop: true, // Pastikan loop juga
      });

      // Sinkronisasi DUA ARAH (Penting!)
      swiperMain.on('slideChange', () => {
        if (swiperNav && !swiperNav.destroyed) {
          swiperNav.slideToLoop(swiperMain.realIndex);
        }
      });
      swiperNav.on('slideChange', () => {
        if (swiperMain && !swiperMain.destroyed) {
          swiperMain.slideToLoop(swiperNav.realIndex);
        }
      });
    };

    document.body.appendChild(script);

    // 4. Fungsi "Cleanup" saat komponen dibongkar
    return () => {
      const existingLink = document.getElementById('swiper-css');
      const existingScript = document.getElementById('swiper-js');
      if (existingLink) document.head.removeChild(existingLink);
      if (existingScript) document.body.removeChild(existingScript);
    };
  }, []); // [] berarti 'jalankan ini satu kali saat komponen dimuat'


  return (
    // LANGKAH 2: Salin-tempel SEMUA HTML dari <body> Anda ke sini
    // (Saya menggunakan kode dari 'clod4.html' sebagai contoh)
    // Div wrapper ini PENTING
    <div className="coverflow-slider-wrapper"> 
      
      {/* SLIDER UTAMA (BACKGROUND BESAR) */}
      <div className="main-slider-container">
        <div className="swiper swiper-main">
          <div className="swiper-wrapper">
            
            {/* Slide 1 */}
            <div className="swiper-slide">
              <div className="slide-background">
                {/* PERBAIKAN KECIL:
                  Di React, Anda tidak bisa menggunakan 'assets/BG_men.png'.
                  Anda harus mengimpornya atau memindahkannya ke folder /public.
                  
                  CARA TERMUDAH: Pindahkan semua gambar Anda (BG_men.png, dll.)
                  ke folder 'public' di root proyek Anda.
                  Lalu ubah src menjadi: src="/BG_men.png"
                */}
                <img src="/BG_men.png" alt="Background 1" />
              </div>
              <div className="overlay"></div>
              <div className="slide-content">
                <h1>BUAT BANYAK MODEL</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
                {/* LANGKAH 3: Ganti <a> dengan <button> */}
                <button onClick={() => navigateTo('vto')} className="btn-kreasi">
                  Mulai Kreasi
                </button>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="swiper-slide">
              <div className="slide-background">
                <img src="/BG_women1.png" alt="Background 2" />
              </div>
              <div className="overlay"></div>
              <div className="slide-content">
                <h1>DESAIN UNIK ANDA</h1>
                <p>Ciptakan model batik eksklusif dengan sentuhan kreativitas Anda...</p>
                <button onClick={() => navigateTo('vto')} className="btn-kreasi">
                  Mulai Kreasi
                </button>
              </div>
            </div>

            {/* Slide 3 */}
            <div className="swiper-slide">
              <div className="slide-background">
                <img src="/BG_women2.png" alt="Background 3" />
              </div>
              <div className="overlay"></div>
              <div className="slide-content">
                <h1>KOLEKSI TERBARU</h1>
                <p>Jelajahi koleksi batik modern dengan motif tradisional...</p>
                <button onClick={() => navigateTo('vto')} className="btn-kreasi">
                  Mulai Kreasi
                </button>
              </div>
            </div>

          </div>
          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
        </div>
      </div>

      {/* SLIDER NAVIGASI (KARTU KECIL KANAN) */}
      <div className="nav-slider-container">
        <div className="swiper swiper-nav">
          <div className="swiper-wrapper">
            
            {/* Card 1 */}
            <div className="swiper-slide">
              <div className="card-image">
                <img src="/men_model1.png" alt="Male Model 1" />
              </div>
              <div className="card-text">
                <h3>Lorem<br />Ipsum</h3>
              </div>
            </div>

            {/* Card 2 */}
            <div className="swiper-slide">
              <div className="card-image">
                <img src="/wmn_model_hjb2.png" alt="Female Model 1" />
              </div>
              <div className="card-text">
                <h3>Lorem<br />Ipsum</h3>
              </div>
            </div>

            {/* Card 3 */}
            <div className="swiper-slide">
              <div className="card-image">
                <img src="/wmn_model_btk1.png" alt="Male Model 2" />
              </div>
              <div className="card-text">
                <h3>Lorem<br />Ipsum</h3>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverflowSlider;