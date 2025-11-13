// src/AndaSeorangSection.jsx

import React from 'react';
// 1. Impor file CSS eksternal kita
import './AndaSeorangSection.css'; 

// 2. Impor gambar-gambar Anda (pastikan path ini benar di folder 'assets')
import kriyaImg from './assets/kriya.jpg';
import designerImg from './assets/designer.jpg';
import pengrajinImg from './assets/pengrajin.jpg';

const AndaSeorangSection = () => {
  return (
    // 3. Kita gunakan <section> dengan kelas unik sebagai pembungkus
    <section className="anda-seorang-section">
      <div className="container">
        
        {/* Header Section (Teks sudah diganti) */}
        <div className="header-section">
          <h1>Anda Seorang...</h1>
          <p>
            Platform kami menghubungkan berbagai individu dengan hasrat yang sama terhadap kriya. 
            Baik Anda seorang pecinta seni, desainer profesional, atau perajin berbakat, 
            kami memiliki ruang untuk Anda berkolaborasi dan berkembang.
          </p>
        </div>

        {/* Cards Container */}
        <div className="cards-container">

          {/* Card 1: Pecinta Kriya */}
          <div className="feature-card">
            <div className="card-image">
              {/* 4. Gunakan variabel gambar yang sudah di-impor */}
              <img src={kriyaImg} alt="Pecinta Kriya" />
            </div>
            <div className="card-content">
              <h3>Pecinta Kriya</h3>
              <p>Ciptakan desain bespoke Anda dan coba langsung dengan Virtual Try-On.</p>
              <a href="#" className="card-cta">Mulai Co-Creation</a>
            </div>
          </div>

          {/* Card 2: Desainer/Brand */}
          <div className="feature-card">
            <div className="card-image">
              <img src={designerImg} alt="Desainer Brand" />
            </div>
            <div className="card-content">
              <h3>Desainer/Brand</h3>
              <p>Akses ribuan aset motif terverifikasi dengan lisensi komersial.</p>
              <a href="/desainer" className="card-cta">Lihat Paket Langganan</a>
            </div>
          </div>

          {/* Card 3: Mitra Perajin */}
          <div className="feature-card">
            <div className="card-image">
              <img src={pengrajinImg} alt="Mitra Perajin" />
            </div>
            <div className="card-content">
              <h3>Mitra Perajin</h3>
              <p>Ubah karyamu menjadi aset digital dan dapatkan royalti pasif.</p>
              <a href="#" className="card-cta">Daftar Sebagai Mitra</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AndaSeorangSection;