import React from 'react';

// --- PERBAIKAN: Impor semua aset Anda DI SINI ---
// (Anda sudah punya file-file ini di `src/assets/`)
// Ganti nama file 'aset 2.png' menjadi 'aset_2.png' (tanpa spasi) jika masih error
import Aset2 from '../assets/aset_2.png';
import Aset3 from '../assets/aset_3.png';
import Aset5 from '../assets/aset_5.png';
import Aset6 from '../assets/aset_6.png';
import Aset7 from '../assets/aset_8.png';
import ModelCewekJadi from '../assets/modelcewekjadi.png';
import KainIkat from '../assets/kainikat.png';
import BatikBurung from '../assets/OIP (7).webp';
import ModelTnpCewek from '../assets/modeltnpacewek.png';
import BatikParallaxImg from '../assets/OIP.webp';
import LivingRoomImg from '../assets/livingroomcarker.jpg';
import Women from '../assets/women.png';
import Men from '../assets/men.png';


// Placeholder untuk Laman 4 (ini masih OK karena ini URL)
const artisan1Placeholder = Women;
const artisan2Placeholder = Men;

// --- Komponen Utama "Cara Kerja" ---
// Kita menerima `patterns` sebagai "prop" dari App.jsx
const CaraKerjaSection = ({ patterns }) => {

  // --- PERBAIKAN: Gunakan variabel yang sudah di-import ---
  // Bukan lagi string path, tapi variabel dari import di atas
  const shirtPlaceholders = [
    Aset2,
    Aset3,
    Aset5,
    Aset6,
    Aset7,
  ];

  const vtoGirlPlaceholder = ModelCewekJadi;
  const infoCard1Placeholder = Aset2; // Menggunakan Aset2 lagi
  const infoCard2Placeholder = KainIkat;
  const infoCard3Placeholder = BatikBurung;

  const productPlaceholder = ModelTnpCewek;

  const batikParallaxUrl = BatikParallaxImg;
  const livingRoomBgUrl = LivingRoomImg;


  // Fungsi untuk menggandakan array batik agar scrolling terlihat mulus
  const scrollablePatterns = [...patterns, ...patterns];

  return (
    // Kontainer utama. Kita beri ID agar link dari Homepage bisa menaut ke sini
    <div id="cara-kerja" className="relative w-full overflow-hidden">

      {/* --- Latar Belakangan Parallax --- */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${batikParallaxUrl})` }}
      />
      {/* Overlay Opacity 92% untuk Latar Parallax */}
      <div className="absolute inset-0 z-10 bg-latar-batik/85" />
      
      {/* --- Konten (di atas Latar Parallax) --- */}
      <div className="relative z-20">
        
        {/* --- Judul Global --- */}
        <h2 className="pt-24 pb-12 text-center text-5xl font-bold text-biru-dongker">
          Mencipta Karya Semudah 4 Langkah
        </h2>

        {/* --- Laman 1: Pilih Base Model (VERSI BARU DENGAN ABSOLUTE POSITIONING) --- */}
        <section className="relative container mx-auto px-4 py-16">
        
        {/* Kotak-kotak Biru Abstrak di Latar (Biarkan)
        <div className="absolute top-0 left-1/4 w-32 h-32 bg-gradient-to-r from-biru-dongker to-biru-muda-terang rounded-2xl opacity-50 blur-lg" />
        <div className="absolute top-20 right-1/4 w-48 h-48 bg-gradient-to-r from-biru-muda-terang to-biru-dongker rounded-2xl opacity-30 blur-xl" />
        <div className="absolute bottom-10 left-1/3 w-24 h-24 bg-gradient-to-r from-biru-dongker to-biru-muda-terang rounded-2xl opacity-40 blur-md" /> */}

        {/* Konten Laman 1 (DIUBAH) */}
        {/* Kita hapus flexbox dan beri min-height untuk menampung elemen absolut */}
        <div className="relative z-10 min-h-[700px]">

            {/* --- Sisi Teks (DIUBAH JADI ABSOLUTE) --- */}
            {/* Diposisikan di kanan-atas dengan Z-index 20 agar di atas */}
            <div className="absolute z-20 top-30 right-0 w-full max-w-md">
            
            {/* Kotak Info (DIUBAH: rounded-3xl) */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 flex items-start gap-5">
                
                {/* Kotak Nomor 1 (DIUBAH: w-16 h-16, text-4xl) */}
                <div className="flex-shrink-0 bg-orange w-16 h-16 flex items-center justify-center rounded-2xl shadow-lg">
                <span className="text-white text-4xl font-bold">1</span>
                </div>

                {/* Grup Teks (Biarkan) */}
                <div className="pt-1">
                <h3 className="text-3xl font-bold text-biru-dongker">Pilih Base Model</h3>
                <p className="text-biru-dongker/80 text-lg mt-2">
                    Pilih model pakaian atau aksesori dari katalog dasar kami yang telah disiapkan.
                </p>
                </div>
            </div>
            </div>
            {/* --- Akhir Sisi Teks --- */}


            {/* --- Sisi Gambar (DIUBAH TOTAL JADI ABSOLUTE) --- */}
            {/* Setiap item kini dibungkus 'div' kaca dan diposisikan manual */}
            {/* Z-index 10 agar di bawah Kotak Info */}

            {/* Item 1 (Kiri atas) */}
            <div className="absolute z-10 top-8 left-0 w-52 bg-white/20 backdrop-blur-md rounded-3xl p-4 shadow-lg border border-white/30">
            <img src={shirtPlaceholders[0]} alt="Base Model 1" className="w-full h-auto drop-shadow-md" />
            </div>
            
            {/* Item 2 (Tengah besar) */}
            <div className="absolute z-10 top-20 left-[25%] w-80 bg-white/20 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/30">
            <img src={shirtPlaceholders[1]} alt="Base Model 2" className="w-full h-auto drop-shadow-md" />
            </div>

            {/* Item 3 (Kiri bawah) */}
            <div className="absolute z-10 bottom-56 left-10 w-56 bg-white/20 backdrop-blur-md rounded-3xl p-4 shadow-lg border border-white/30">
            <img src={shirtPlaceholders[2]} alt="Base Model 3" className="w-full h-auto drop-shadow-md" />
            </div>

            {/* Item 4 (Kanan, di bawah info box) */}
            <div className="absolute z-10 top-48 right-[26%] w-60 bg-white/20 backdrop-blur-md rounded-3xl p-4 shadow-lg border border-white/30">
            <img src={shirtPlaceholders[3]} alt="Base Model 4" className="w-full h-auto drop-shadow-md" />
            </div>
            
            {/* Item 5 (Kanan bawah) */}
            <div className="absolute z-10 top-56 right-0 w-60 bg-white/20 backdrop-blur-md rounded-3xl p-4 shadow-lg border border-white/30">
            <img src={shirtPlaceholders[4]} alt="Base Model 5" className="w-full h-auto drop-shadow-md" />
            </div>
            {/* --- Akhir Sisi Gambar --- */}

        </div>
        </section>

        {/* --- Elemen Lingkaran (Pengganti Garis Penghubung) --- */}
        {/* Kita tetap pakai h-32 dan my-12 sebagai 'spacer' antar laman,
        TAPI kita hapus 'overflow-hidden' 
        */}
        <div className="relative h-16 my-12 flex justify-center items-center">
        {/* Ini adalah Lingkaran Sempurna Anda */}
        {/* w-64 h-64 (sama) = Lingkaran Sempurna.
            blur-xl = Agar halus seperti elemen abstrak lainnya.
            absolute = Agar tidak mengganggu flow dokumen.
        */}
        <div 
            className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-r from-orange-dark to-putih-krem opacity-30 rounded-full blur-lg"
        />
        <div 
            className="absolute bottom-5 right-20 w-80 h-80 bg-gradient-to-r from-orange-dark to-putih-krem opacity-30 rounded-full blur-lg"
        />
        </div>
        

        {/* --- Laman 2: Pilih Aset Model (VERSI BARU DENGAN ABSOLUTE & OVERLAP) --- */}
        <section className="relative py-16">
        
        {/* Konten Laman 2 - Diubah ke absolute positioning */}
        <div className="relative z-10 min-h-[500px] container mx-auto px-4">
            
            {/* 1. Sisi Teks (Info Box) - Diposisikan di kanan */}
            <div className="absolute z-20 top-0 right-4 w-full max-w-md">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 flex items-start gap-5">
                
                {/* Kotak Nomor 2 (Besar) */}
                <div className="flex-shrink-0 bg-orange w-20 h-20 flex items-center justify-center rounded-2xl shadow-lg">
                <span className="text-white text-5xl font-bold">2</span>
                </div>

                {/* Grup Teks */}
                <div className="pt-1">
                <h3 className="text-3xl font-bold text-biru-dongker">Pilih Aset Model</h3>
                <p className="text-biru-dongker/80 text-lg mt-2">
                    Jelajahi galeri motif otentik yang diunggah langsung oleh mitra perajin kami.
                </p>
                </div>
            </div>
            </div>

            {/* 2. Sisi Grid Batik (Box Kaca) - Diposisikan di kiri & tumpang tindih */}
            {/* GOAL 1 & 2: Box lebih lebar (w-[60%]) tumpang tindih dgn z-10 */}
            <div className="absolute z-10 top-12 left-4 w-[60%] 
                        bg-white/80 backdrop-blur-md rounded-2xl border border-white/30 
                        p-4 pb-8 /* <-- GOAL 3: Padding bawah ditambahkan */
                        ">
                
                {/* GOAL 4: Kontainer ini menjaga ukuran galeri batik tetap (h-96) */}
                <div className="w-full h-96 overflow-hidden flex gap-4 group relative">
                    
                    {/* EFEK FOG/GRADIENT (disesuaikan agar memudar ke putih) */}
                    <div className="absolute inset-0 z-30 pointer-events-none">
                        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-white/90 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/90 to-transparent" />
                    </div>

                    {/* Kolom 1 (Scroll ke Atas) */}
                    <div className="w-1/3 space-y-4 group-hover:pause animate-scroll-up">
                        {scrollablePatterns.slice(0, 6).map((pattern, index) => (
                        <img
                            key={`col1-${index}`}
                            src={pattern.image}
                            alt={pattern.name}
                            className="rounded-2xl shadow-lg z-20 transition-all duration-300 hover:brightness-75 hover:shadow-xl"
                        />
                        ))}
                    </div>
                    
                    {/* Kolom 2 (Scroll ke Bawah) */}
                    <div className="w-1/3 space-y-4 group-hover:pause animate-scroll-down">
                        {scrollablePatterns.slice(6, 12).map((pattern, index) => (
                        <img
                            key={`col2-${index}`}
                            src={pattern.image}
                            alt={pattern.name}
                            className="rounded-2xl shadow-lg z-20 transition-all duration-300 hover:brightness-75 hover:shadow-xl"
                        />
                        ))}
                    </div>
                    
                    {/* Kolom 3 (Scroll ke Atas) */}
                    <div className="w-1/3 space-y-4 group-hover:pause animate-scroll-up">
                        {scrollablePatterns.slice(2, 8).map((pattern, index) => (
                        <img
                            key={`col3-${index}`}
                            src={pattern.image}
                            alt={pattern.name}
                            className="rounded-2xl shadow-lg z-20 transition-all duration-300 hover:brightness-75 hover:shadow-xl"
                        />
                        ))}
                    </div>

                </div> {/* Akhir Kontainer Konten (Goal 4) */}
            </div> {/* Akhir Sisi Grid Batik (Box Kaca) */}
            
        </div>
        </section>

        {/* --- Laman 3: Coba VTO (VERSI BARU DENGAN ABSOLUTE POSITIONING) --- */}
        <section 
        className="relative bg-cover bg-center h-[800px] overflow-hidden"
        // Ganti `livingRoomBgUrl` dengan impor gambar Anda
        style={{ backgroundImage: `url(${livingRoomBgUrl})` }}
        >
        {/* Overlay gelap untuk keterbacaan */}
        <div className="absolute inset-0 bg-biru-dongker/30 z-0" />
        
        {/* Kontainer Posisi: 
            Ini adalah div utama. 'relative' agar semua 'absolute' di dalamnya 
            mengacu pada kontainer ini. 'h-full' penting.
        */}
        <div className="relative z-10 container mx-auto max-w-7xl h-full">

            {/* 1. Model VTO (Diposisikan di tengah bawah) */}
            <img 
            src={vtoGirlPlaceholder} 
            alt="Model VTO" 
            className="absolute z-10 bottom-0 left-1/2 -translate-x-1/2 h-[95%] w-auto object-contain pointer-events-none" 
            />

            {/* 2. Tombol Submit (Diposisikan di kiri bawah) */}
            <button className="absolute z-20 bottom-16 left-10 bg-orange text-white font-bold px-10 py-4 rounded-xl text-lg shadow-lg hover:bg-opacity-90 transition-all">
            Mulai Desain
            </button>

            {/* 3. Kartu Judul "Coba VTO" (Kanan Atas) */}
            <div className="absolute z-20 top-16 right-10 w-full max-w-sm bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 flex items-start gap-5">
            {/* Kotak Nomor 3 */}
            <div className="flex-shrink-0 bg-orange w-16 h-16 flex items-center justify-center rounded-2xl shadow-lg">
                <span className="text-white text-5xl font-bold">3</span>
            </div>
            {/* Grup Teks */}
            <div className="pt-1">
                <h3 className="text-3xl font-bold text-biru-dongker">Coba VTO</h3>
                <p className="text-biru-dongker/80 text-lg mt-2">
                Masuk ke Studio Co-Creation, atur motif, dan lihat hasilnya langsung di tubuh Anda via Virtual Try On!
                </p>
            </div>
            </div>

            {/* 4. Kartu Gambar Baju (Tengah-Kanan) */}
            <div className="absolute z-20 top-[36%] left-[58%] w-48 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg rotate-[-5deg]">
            <img src={infoCard1Placeholder} alt="Info Card 1" className="w-full h-auto object-cover rounded-lg" />
            </div>

            {/* 5. Kartu Gambar Syal (Bawah Baju) */}
            <div className="absolute z-20 top-[65%] left-[60%] w-48 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-lg rotate-[5deg]">
            <img src={infoCard2Placeholder} alt="Info Card 2" className="w-full h-auto object-cover rounded-lg" />
            </div>

            {/* 4. Kartu Gambar Batik (Tengah-Kiri - POSISI DIPERBAIKI) */}
            <div className="absolute z-20 top-[40%] left-[20%]  /* SESUAIKAN POSISI INI */
            w-48 bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-xl shadow-biru-dongker/40 /* DROP SHADOW BARU */
            rotate-[-5deg] /* Sedikit rotasi agar lebih mirip Figma */">
            {/* Pastikan `infoCard3Placeholder` sudah diimpor */}
            <img src={infoCard3Placeholder} alt="Info Card 3" className="w-full h-auto object-cover rounded-lg" />
            </div>

            {/* 7. Kartu Info Kriya (Kiri) - Mengambil data dari kartu 1 Anda */}
            <div className="absolute z-20 top-[30%] left-10 /* SESUAIKAN POSISI INI UNTUK MENGHINDARI TABRAKAN */
            w-full max-w-xs bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-4 border-2 border-biru-dongker /* BORDER BARU */">
            <h4 className="font-bold text-orange text-lg">Info Kirana</h4>
            <p className="text-sm text-biru-dongker/80 mt-2">
                {/* Ini adalah teks dari info card 1 Anda sebelumnya */}
                Burung, sebagai makhluk yang bisa terbang bebas, melambangkan kebebasan, cita-cita yang tinggi, dan keindahan.
            </p>
            </div>

            {/* 8. Kartu Info Perajin (Kanan Bawah) - Mengambil data dari kartu 2 Anda */}
            <div className="absolute z-20 top-[75%] right-10 w-full max-w-xs bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-4 border-2 border-biru-dongker">
            <h4 className="font-bold text-orange text-lg">Info Kirana</h4>
            <p className="text-sm text-biru-dongker/80 mt-2">
                {/* Ini adalah teks dari info card 2 Anda sebelumnya */}
                Biru sering diasosiasikan dengan langit dan laut, melambangkan ketenangan, kedamaian, dan stabilitas. Dalam beberapa budaya, biru juga dikaitkan dengan spiritualitas dan kebijaksanaan.
            </p>
            </div>

        </div>
        </section>

        {/* --- Laman 4: Dibuat oleh Perajin --- */}
        {/* Latar parallax batik akan muncul kembali di sini */}
        <section className="relative container mx-auto px-4 py-24">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12">
            {/* Sisi Gambar Produk Jadi (Placeholder) */}
            <div className="flex-1 max-w-md">
              {/* Ganti `src` ini dengan impor gambar Anda */}
              <img src={productPlaceholder} alt="Produk Jadi" className="rounded-2xl shadow-xl" />
            </div>
            
            {/* Sisi Teks & Profil Perajin */}
            <div className="flex-1 max-w-lg space-y-6">
              <span className="flex items-center gap-3 mb-2">
                {/* Kotak Nomor 3 */}
                <div className="flex-shrink-0 bg-orange w-16 h-16 flex items-center justify-center rounded-2xl shadow-lg">
                    <span className="text-white text-5xl font-bold">4</span>
                </div>
                <h3 className="text-3xl font-bold text-biru-dongker">Dibuat oleh Perajin</h3>
              </span>
              <p className="text-biru-dongker/80 text-lg">
                Desain Anda akan kustom dibuat oleh mitra perajin kami dan dikirim ke rumah Anda!
              </p>
              
              {/* Profil Perajin 1 (Placeholder) */}
              <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-4 flex gap-4 items-center">
                <img src={artisan1Placeholder} alt="Kumala" className="w-16 h-16 rounded-full" />
                <div>
                  <h4 className="font-bold text-biru-dongker">Kumala</h4>
                  <p className="text-sm text-biru-dongker/80">Perajin dari Kupang yang ahli...</p>
                </div>
              </div>
              
              {/* Profil Perajin 2 (Placeholder) */}
              <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-4 flex gap-4 items-center">
                <img src={artisan2Placeholder} alt="Dodi" className="w-16 h-16 rounded-full" />
                <div>
                  <h4 className="font-bold text-biru-dongker">Dodi Setiawan</h4>
                  <p className="text-sm text-biru-dongker/80">Perajin batik tulis dari Yogyakarta...</p>
                </div>
              </div>

              <button className="bg-orange text-white font-bold px-8 py-4 rounded-xl text-lg shadow-lg hover:bg-opacity-90 transition-all">
                Mulai Pemesanan
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default CaraKerjaSection;