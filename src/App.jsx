import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// 1. Impor Halaman (Pages) Anda
import Homepage from './pages/HomePage'; 
import ForArtisansPage from './pages/ForArtisansPage';
import ForDesignersPage from './pages/ForDesignersPage';
import VTOPage from './pages/VTOPage';

// 2. Impor Layout Baru Anda
// import MainLayout from './components/MainLayout'; // <-- DIHAPUS (atau dikomentari)

// 3. Impor CSS global Anda
import './App.css'; 

function App() {
  return (
    <BrowserRouter>
      {/* Tambahkan ini agar scroll ke #cara-kerja menjadi mulus! */}
      <style>{'html { scroll-behavior: smooth; }'}</style>
      
      <Routes>
        
        {/* --- Hapus wrapper <Route element={<MainLayout />}> --- */}
        {/* <Route element={<MainLayout />}> <-- Dihapus */}
          <Route path="/" element={<Homepage />} />
          <Route path="/perajin" element={<ForArtisansPage />} />
          <Route path="/desainer" element={<ForDesignersPage />} />
          <Route path="/galeri" element={<div>Galeri Aset</div>} />
        {/* </Route> <-- Dihapus */}
        
        {/* --- Rute Full-Screen (Tanpa Navbar) --- */}
        <Route path="/vto" element={<VTOPage />} /> 

      </Routes>
    </BrowserRouter>
  );
}

export default App;