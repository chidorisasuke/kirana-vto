import React from 'react';
// 1. Impor komponen uploader yang sudah kita buat
import FileUploader from './FileUploader.jsx'; 
// 2. Impor CSS baru untuk segmen ini
import './UploadSection.css'; 

const UploadSection = () => {
  return (
    // Ini adalah "wadah" dengan latar belakang biru dongker
    <section className="upload-section-wrapper">
      <div className="container mx-auto px-4 py-24 text-center">
        
        {/* Konten Teks (Judul & Deskripsi) */}
        <div className="max-w-2xl mx-auto mb-12">
          <h1 className="text-5xl font-bold text-white mb-6">
            Unggah Karyamu
          </h1>
          <p className="text-lg text-gray-300">
            Jadilah bagian dari galeri aset kami. Unggah foto atau video kriya Anda, 
            dan biarkan desainer di seluruh dunia menemukan karya Anda.
          </p>
        </div>

        {/* 3. Tempatkan Komponen "Alat" Uploader Anda di Sini */}
        <div className="max-w-2xl mx-auto">
          {/* Ini adalah komponen yang Anda buat sebelumnya */}
          <FileUploader /> 
        </div>

      </div>
    </section>
  );
};

export default UploadSection;