import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. IMPOR useNavigate
import { Pose } from '@mediapipe/pose';
import { Camera } from '@mediapipe/camera_utils';

// --- ASET UNTUK LAMAN VTO ---
import BgImage from '../assets/bg-vto.jpg'; // (Perbaiki path ke '../assets/')
import TShirtIcon from '../assets/t-shirt.png';
import LotusIcon from '../assets/lotus.png';
import BowIcon from '../assets/bow (2).png';
import Face from '../assets/20.png';
import HalfBody from '../assets/19.png';
import FullBody from '../assets/18.png';
// Base Model Pakaian
import Aset2 from '../assets/aset_2.png';
import Aset3 from '../assets/aset_3.png';
import Aset5 from '../assets/aset_5.png';
import Aset6 from '../assets/aset_6.png';
import Aset7 from '../assets/aset_8.png';
// Impor Batik (untuk panel motif)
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
// ================= KOMPONEN VTO PAGE (DIPERBARUI) ===================
// ====================================================================

// --- Ikon SVG (HANYA UNTUK TOMBOL KAMERA) ---
const IconCamera = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  );
  // --- Akhir Ikon SVG ---
  
  // --- Ikon Search Baru ---
  const IconSearch = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
  // --- Akhir Ikon SVG ---
  
  // --- BARU: Ikon Home ---
  const IconHome = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
  // --- Akhir Ikon SVG ---
  
  // 2. HAPUS PROPS. Komponen ini sekarang mandiri.
  const VTOPage = () => {
    // 3. TAMBAHKAN 'useNavigate'
    const navigate = useNavigate();

    const [selectedModel, setSelectedModel] = useState('face');
    const [selectedPattern, setSelectedPattern] = useState(null);
    const [selectedModelItem, setSelectedModelItem] = useState(null);
    const [selectedAtribut, setSelectedAtribut] = useState(null);
    const [isCameraActive, setIsCameraActive] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState(null);
    const [activeMenu, setActiveMenu] = useState('model'); 
    const [searchTerm, setSearchTerm] = useState('');
    const [searchTermModel, setSearchTermModel] = useState('');
    const [searchTermAtribut, setSearchTermAtribut] = useState('');
  
    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const canvasRef = useRef(null);
    const poseRef = useRef(null);
    const cameraRef = useRef(null);
    const animationFrameRef = useRef(null);
  
    // State untuk cloth processing
    const [clothImage, setClothImage] = useState(null);
    const [processedClothImage, setProcessedClothImage] = useState(null);
  
    // PERBAIKI INI agar sesuai dengan IP Windows Anda jika perlu
    const API_URL = 'http://localhost:5000/api';
  
    // 4. PINDAHKAN DATA KE SINI (karena props dihapus)
    const modelItems = [
        { id: 'model1', name: 'Kemeja Santai', image: Aset2 },
        { id: 'model2', name: 'Blus Peplum Belt', image: Aset3 },
        { id: 'model3', name: 'Blazer Formal', image: Aset5 },
        { id: 'model4', name: 'Kemeja Lengan Panjang', image: Aset6 },
        { id: 'model5', name: 'Vest Wanita', image: Aset7 },
    ];
    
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

    const atributItems = [
      // Array ini juga masih kosong.
    ];
  
    const modelThumbnails = [
      { id: 'face', name: 'Face', image: Face },
      { id: 'half', name: 'Half Body', image: HalfBody },
      { id: 'full', name: 'Full Body', image: FullBody }
    ];
  
    const filteredPatterns = patterns.filter(pattern =>
      pattern.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  
    const filteredModelItems = modelItems.filter(item =>
      item.name.toLowerCase().includes(searchTermModel.toLowerCase())
    );
  
    const filteredAtributItems = atributItems.filter(item =>
      item.name.toLowerCase().includes(searchTermAtribut.toLowerCase())
    );
  
     // ======== Initialize MediaPipe Pose ========
     useEffect(() => {
      const initPose = async () => {
        const pose = new Pose({
          locateFile: (file) => {
            return `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`;
          }
        });
  
        pose.setOptions({
          modelComplexity: 1,
          smoothLandmarks: true,
          minDetectionConfidence: 0.5,
          minTrackingConfidence: 0.5
        });
  
        pose.onResults(onPoseResults);
        poseRef.current = pose;
      };
  
      initPose();
  
      return () => {
        stopCamera();
      };
    }, []);
  
    // ======== Pose Results Handler ========
    const onPoseResults = (results) => {
      if (!results.poseLandmarks || !canvasRef.current || !videoRef.current) return;
  
      const canvas = canvasRef.current;
      const video = videoRef.current;
      const ctx = canvas.getContext('2d');
  
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
  
      // Clear and draw video
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  
      const landmarks = results.poseLandmarks;
  
      // Apply crop/zoom based on selected model
      applyCropTransform(ctx, landmarks, canvas.width, canvas.height);
  
      // Draw cloth if model item is selected
      if (selectedModelItem && processedClothImage) {
        drawClothOnBody(ctx, landmarks, canvas.width, canvas.height);
      }
  
      ctx.restore();
    };
  
    // ======== Apply Crop/Zoom berdasarkan Face/Half/Full ========
    const applyCropTransform = (ctx, landmarks, width, height) => {
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      tempCanvas.width = width;
      tempCanvas.height = height;
      tempCtx.drawImage(ctx.canvas, 0, 0);
  
      let cropX = 0, cropY = 0, cropW = width, cropH = height;
  
      if (selectedModel === 'face') {
        // Crop to face area
        const nose = landmarks[0];
        const leftEar = landmarks[7];
        const rightEar = landmarks[8];
  
        // PERBAIKAN: Mengurangi zoom 'face'
        const faceWidth = Math.abs(rightEar.x - leftEar.x) * width * 1.8; // Diubah dari 2.5
        const faceHeight = faceWidth * 1.3;
  
        cropX = nose.x * width - faceWidth / 2;
        cropY = nose.y * height - faceHeight / 3;
        cropW = faceWidth;
        cropH = faceHeight;
      } else if (selectedModel === 'half') {
        // Crop to half body (head to waist)
        const nose = landmarks[0];
        const leftHip = landmarks[23];
  
        const halfBodyWidth = width * 0.5;
        const halfBodyHeight = Math.abs(nose.y - leftHip.y) * height * 1.2;
  
        cropX = width / 2 - halfBodyWidth / 2;
        cropY = nose.y * height - halfBodyHeight * 0.1;
        cropW = halfBodyWidth;
        cropH = halfBodyHeight;
      }
      // else full body = no crop
  
      // Apply crop
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(tempCanvas, cropX, cropY, cropW, cropH, 0, 0, width, height);
    };
  
    // ======== Draw Cloth on Body dengan Tracking ========
    const drawClothOnBody = (ctx, landmarks, canvasWidth, canvasHeight) => {
      if (!processedClothImage) return;
  
      const leftShoulder = landmarks[11];
      const rightShoulder = landmarks[12];
      const leftHip = landmarks[23];
      const rightHip = landmarks[24];
  
      // Calculate dimensions
      const shoulderWidth = Math.abs(rightShoulder.x - leftShoulder.x) * canvasWidth;
      const torsoHeight = Math.abs(leftShoulder.y - leftHip.y) * canvasHeight;
  
      const clothWidth = shoulderWidth * 1.4;
      const clothHeight = torsoHeight * 1.3;
  
      // Calculate center position
      const centerX = ((leftShoulder.x + rightShoulder.x) / 2) * canvasWidth;
      const topY = leftShoulder.y * canvasHeight;
  
      // Calculate rotation angle
      const angle = Math.atan2(
        rightShoulder.y - leftShoulder.y,
        rightShoulder.x - leftShoulder.x
      );
  
      // Create cloth image
      const img = new Image();
      img.src = processedClothImage;
  
      // Draw with transform
      ctx.save();
      ctx.translate(centerX, topY);
      ctx.rotate(angle);
  
      // Apply slight perspective skew
      const skewX = (leftHip.x - leftShoulder.x) * 0.2;
      const skewY = (rightHip.x - rightShoulder.x) * 0.2;
      ctx.transform(1, skewY, skewX, 1, 0, 0);
  
      // Draw cloth
      ctx.globalAlpha = 0.85;
      ctx.drawImage(img, -clothWidth / 2, 0, clothWidth, clothHeight);
  
      ctx.restore();
    };
  
    // ======== Camera Controls ========
    const startCamera = async () => {
      try {
        setError(null);
        setIsProcessing(true);
  
        if (!videoRef.current || !poseRef.current) {
          throw new Error('Video or Pose not ready');
        }
  
        const camera = new Camera(videoRef.current, {
          onFrame: async () => {
            if (poseRef.current && videoRef.current) {
              await poseRef.current.send({ image: videoRef.current });
            }
          },
          width: 1280,
          height: 720
        });
  
        await camera.start();
        cameraRef.current = camera;
        setIsCameraActive(true);
        setIsProcessing(false);
      } catch (err) {
        console.error('Camera error:', err);
        setError('Tidak dapat mengakses kamera');
        setIsProcessing(false);
      }
    };
  
    const stopCamera = () => {
      if (cameraRef.current) {
        cameraRef.current.stop();
        cameraRef.current = null;
      }
      setIsCameraActive(false);
  
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    };
  
    useEffect(() => {
      return () => {
        stopCamera();
      };
    }, []);
  
    const handleCameraButtonClick = () => {
      if (isCameraActive) {
        stopCamera();
      } else {
        startCamera();
      }
    };
  
     // ======== Process Cloth Image ========
     useEffect(() => {
      if (selectedModelItem) {
        // Cari item model lengkap dari ID-nya
        const fullModelItem = modelItems.find(item => item.id === selectedModelItem);
        if (fullModelItem) {
          processClothImage(fullModelItem);
        }
      }
    }, [selectedModelItem]);
  
    const processClothImage = async (modelItem) => {
      try {
        setIsProcessing(true);
  
        const response = await fetch(modelItem.image);
        const blob = await response.blob();
  
        const formData = new FormData();
        // 5. PERBAIKAN BUG 400: Tambahkan nama file 'cloth.png'
        formData.append('cloth_image', blob, 'cloth.png'); 
        formData.append('width', '500');
        formData.append('height', '600');
  
        const result = await fetch(`${API_URL}/process-cloth`, {
          method: 'POST',
          body: formData
        });
  
        const data = await result.json();
  
        if (data.success) {
          setClothImage(data.cloth_data);
          applyPatternToCloth(data.cloth_data);
        }
  
        setIsProcessing(false);
      } catch (err) {
        console.error('Error processing cloth:', err);
        setError('Gagal memproses baju');
        setIsProcessing(false);
      }
    };
  
    // ======== Apply Pattern to Cloth ========
    useEffect(() => {
      if (clothImage) {
        // Cari pattern lengkap dari ID-nya
        const fullPattern = patterns.find(p => p.id === selectedPattern);
        applyPatternToCloth(clothImage, fullPattern);
      }
    }, [clothImage, selectedPattern]);
  
    const applyPatternToCloth = async (baseClothImage, fullPattern) => {
      // Jika tidak ada pattern dipilih, langsung set gambar baju dasar
      if (!fullPattern) {
        setProcessedClothImage(baseClothImage);
        return;
      }
  
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
  
        const clothImg = new Image();
        const patternImg = new Image();
  
        clothImg.src = baseClothImage;
        patternImg.src = fullPattern.image;
  
        await Promise.all([
          new Promise(resolve => clothImg.onload = resolve),
          new Promise(resolve => patternImg.onload = resolve)
        ]);
  
        canvas.width = clothImg.width;
        canvas.height = clothImg.height;
  
        // Draw pattern
        ctx.drawImage(patternImg, 0, 0, canvas.width, canvas.height);
  
        // Blend with cloth (multiply)
        ctx.globalCompositeOperation = 'multiply';
        ctx.drawImage(clothImg, 0, 0);
  
        // Restore alpha
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(clothImg, 0, 0);
  
        setProcessedClothImage(canvas.toDataURL('image/png'));
      } catch (err) {
        console.error('Error applying pattern:', err);
        setProcessedClothImage(baseClothImage);
      }
    };
  
  
    const handleMenuClick = (menu) => {
      if (activeMenu === menu) {
        setActiveMenu(null);
      } else {
        setActiveMenu(menu);
      }
    };
  
    return (
      <div 
        className="min-h-screen flex items-center justify-center p-4 font-sans bg-cover bg-center"
        style={{
          backgroundImage: `url(${BgImage})`
        }}
      >
        {/* Layout Utama */}
        <div className="w-full max-w-7xl flex gap-4 relative">
  
          {/* --- Pesan Kesalahan --- */}
          {error && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-red-600 text-white py-2 px-4 rounded-lg z-30 flex items-center gap-4">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="font-bold text-lg">&times;</button>
            </div>
          )}
  
          {/* Processing Indicator */}
          {isProcessing && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white py-2 px-4 rounded-lg z-30">
              Memproses...
            </div>
          )}
          
          {/* --- Sidebar Kiri ("Tampilan") --- */}
          <div className="w-28 flex flex-col gap-3">
            <div className="p-3 text-white">
              <h3 className="text-sm font-semibold mb-3 text-center">Tampilan</h3>
              <div className="flex flex-col gap-2">
                {modelThumbnails.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model.id)}
                    className={`w-full aspect-square rounded-xl overflow-hidden border-2 transition-all 
                      bg-white bg-opacity-20 backdrop-blur-sm hover:border-white/50
                      ${
                      selectedModel === model.id
                        ? 'border-white shadow-lg scale-105'
                        : 'border-transparent'
                    }`}
                  >
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = 'https://placehold.co/100x100/ef4444/ffffff?text=Error'; }}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
  
                  {/* Tengah - Display Area */}
                  <div className="flex-1 relative">
            <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl overflow-hidden shadow-2xl aspect-square relative">
              
              {/* Video (hidden) */}
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                style={{ display: 'none' }}
              />
  
              {/* Canvas untuk rendering */}
              <canvas
                ref={canvasRef}
                className="w-full h-full object-cover"
              />
  
              {/* Placeholder ketika camera off */}
              {!isCameraActive && (
                <div className="absolute inset-0 flex items-center justify-center text-white">
                  <div className="text-center">
                    <img src={TShirtIcon} alt="Placeholder" className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">Klik tombol kamera untuk memulai</p>
                  </div>
                </div>
              )}
            </div>
  
            {/* Camera Button */}
            <button
              onClick={handleCameraButtonClick}
              className={`absolute bottom-6 right-6 rounded-full p-4 shadow-lg transition-all hover:scale-110 z-20 ${
                isCameraActive ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-white hover:bg-gray-100 text-gray-700'
              }`}
            >
              <IconCamera />
            </button>
          </div>
  
          {/* --- Sidebar Kanan (Layout "Canva") --- */}
          <div className="flex flex-row-reverse gap-3">
            
            {/* Panel Ikon (Model, Motif, Atribut) */}
            <div className="w-24 bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-2 text-white flex flex-col gap-2 border-2">
              
  
              {/* Tombol Model */}
              <button
                onClick={() => handleMenuClick('model')}
                className={`p-4 rounded-xl flex flex-col items-center gap-1 transition-all relative overflow-hidden ${
                  activeMenu === 'model'
                  ? 'text-black'
                  : 'text-white hover:bg-white hover:bg-opacity-10'
                }`}
              >
                <div className={`absolute inset-0 bg-white rounded-xl transition-all duration-300 ${activeMenu === 'model' ? 'opacity-40' : 'opacity-0 scale-90'} border-2`} />
                <div className="relative z-10 flex flex-col items-center">
                  <img 
                    src={TShirtIcon} 
                    alt="Model Icon" 
                    className={`w-12 h-12 transition-all ${activeMenu === 'model' ? 'filter-none' : 'filter grayscale opacity-70'}`} 
                  />
                  <h3 className="text-sm font-semibold mt-1">Model</h3>
                </div>
              </button>
  
              {/* Tombol Motif */}
              <button
                onClick={() => handleMenuClick('motif')}
                className={`p-4 rounded-xl flex flex-col items-center gap-1 transition-all relative overflow-hidden ${
                  activeMenu === 'motif'
                    ? 'text-black' 
                    : 'text-white hover:bg-white hover:bg-opacity-10'
                }`}
              >
                <div className={`absolute inset-0 bg-white rounded-xl transition-all duration-300 ${activeMenu === 'motif' ? 'opacity-40' : 'opacity-0 scale-90'} border-2`} />
                <div className="relative z-10 flex flex-col items-center">
                  <img 
                    src={LotusIcon} 
                    alt="Motif Icon" 
                    className={`w-12 h-12 transition-all ${activeMenu === 'motif' ? 'filter-none' : 'filter grayscale opacity-70'}`} 
                  />
                  <h3 className="text-sm font-semibold mt-1">Motif</h3>
                </div>
              </button>
  
              {/* Tombol Atribut */}
              <button
                onClick={() => handleMenuClick('atribut')}
                className={`p-4 rounded-xl flex flex-col items-center gap-1 transition-all relative overflow-hidden ${
                  activeMenu === 'atribut'
                    ? 'text-black'
                    : 'text-white hover:bg-white hover:bg-opacity-10'
                }`}
              >
                <div className={`absolute inset-0 bg-white rounded-xl transition-all duration-300 ${activeMenu === 'atribut' ? 'opacity-40' : 'opacity-0 scale-90'} border-2`} />
                <div className="relative z-10 flex flex-col items-center">
                  <img 
                    src={BowIcon} 
                    alt="Atribut Icon" 
                    className={`w-12 h-12 transition-all ${activeMenu === 'atribut' ? 'filter-none' : 'filter grayscale opacity-70'}`} 
                  />
                  <h3 className="text-sm font-semibold mt-1">Atribut</h3>
                </div>
              </button>
  
                {/* Garis pemisah opsional */}
                <hr className="border-white/20 mx-2" />
                {/* --- AKHIR TOMBOL HOME BARU --- */}
  
                {/* --- TOMBOL HOME BARU --- */}
                <button
                  // 6. PERBAIKI FUNGSI 'navigateTo'
                  onClick={() => navigate('/')} // <-- Menggunakan hook 'navigate'
                  className={`p-4 rounded-xl flex flex-col items-center gap-1 transition-all text-white hover:bg-white hover:bg-opacity-10`}
                  title="Kembali ke Homepage"
                >
                  {/* Wrapper untuk menyamakan ukuran ikon */}
                  <div className="w-12 h-12 flex items-center justify-center">
                    <IconHome />
                  </div>
                  <h3 className="text-sm font-semibold mt-1">Home</h3>
                </button>
    
  
            </div>
  
            {/* Panel Model (Panel Samping) */}
            <div className={`transition-all duration-300 ease-in-out ${activeMenu === 'model' ? 'max-w-xs w-80 opacity-100' : 'max-w-0 w-0 opacity-0'}`}>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-5 pb-5 text-white h-full border-2">
                {/* Search Bar untuk Model */}
                <div className="relative mb-3">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 text-white/70">
                    <IconSearch />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Mencari model..." 
                    className="w-full bg-transparent border-b border-white/50 pb-1 pl-7 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors"
                    value={searchTermModel}
                    onChange={(e) => setSearchTermModel(e.target.value)}
                  />
                </div>
  
                {/* Grid untuk Model Items */}
                <div className="grid grid-cols-2 gap-2 max-h-[520px] overflow-y-auto pr-3 pb-4 scrollbar-thin scrollbar-track-white/10 scrollbar-thumb-white/30 hover:scrollbar-thumb-white/50">
                  {filteredModelItems.length > 0 ? (
                    filteredModelItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedModelItem(item.id)}
                        className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                          selectedModelItem === item.id
                            ? 'border-white shadow-lg scale-105'
                            : 'border-transparent hover:border-white/50'
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.src = 'https://placehold.co/100x100/ef4444/ffffff?text=Error'; }}
                        />
                      </button>
                    ))
                  ) : (
                    <div className="col-span-2 text-center text-white/50 py-8">
                      <p className="text-sm">Tidak ada model tersedia</p>
                      <p className="text-xs mt-1">Gambar akan ditambahkan kemudian</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
  
            {/* Panel Motif (Panel Samping) */}
            <div className={`transition-all duration-300 ease-in-out ${activeMenu === 'motif' ? 'max-w-xs w-80 opacity-100' : 'max-w-0 w-0 opacity-0'}`}>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-5 pb-5 text-white h-full border-2">
                {/* Search Bar untuk Motif */}
                <div className="relative mb-3">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 text-white/70">
                    <IconSearch />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Mencari batik..." 
                    className="w-full bg-transparent border-b border-white/50 pb-1 pl-7 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
  
                {/* Grid untuk Patterns */}
                <div className="grid grid-cols-2 gap-2 max-h-[520px] overflow-y-auto pr-3 pb-4 scrollbar-thin scrollbar-track-white/10 scrollbar-thumb-white/30 hover:scrollbar-thumb-white/50">
                  {filteredPatterns.map((pattern) => (
                    <button
                      key={pattern.id}
                      onClick={() => setSelectedPattern(pattern.id)}
                      className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                        selectedPattern === pattern.id
                          ? 'border-white shadow-lg scale-105'
                          : 'border-transparent hover:border-white/50'
                      }`}
                    >
                      <img
                        src={pattern.image}
                        alt={pattern.name}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = 'https://placehold.co/100x100/ef4444/ffffff?text=Error'; }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
  
            {/* Panel Atribut (Panel Samping) */}
            <div className={`transition-all duration-300 ease-in-out ${activeMenu === 'atribut' ? 'max-w-xs w-80 opacity-100' : 'max-w-0 w-0 opacity-0'}`}>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-5 pb-5 text-white h-full border-2">
                {/* Search Bar untuk Atribut */}
                <div className="relative mb-3">
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 text-white/70">
                    <IconSearch />
                  </span>
                  <input 
                    type="text" 
                    placeholder="Mencari atribut..." 
                    className="w-full bg-transparent border-b border-white/50 pb-1 pl-7 text-white placeholder-white/70 focus:outline-none focus:border-white transition-colors"
                    value={searchTermAtribut}
                    onChange={(e) => setSearchTermAtribut(e.target.value)}
                  />
                </div>
  
                {/* Grid untuk Atribut Items */}
                <div className="grid grid-cols-2 gap-2 max-h-[520px] overflow-y-auto pr-3 pb-4 scrollbar-thin scrollbar-track-white/10 scrollbar-thumb-white/30 hover:scrollbar-thumb-white/50">
                  {filteredAtributItems.length > 0 ? (
                    filteredAtributItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedAtribut(item.id)}
                        className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                          selectedAtribut === item.id
                            ? 'border-white shadow-lg scale-105'
                            : 'border-transparent hover:border-white/50'
                        }`}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.src = 'https://placehold.co/100x100/ef4444/ffffff?text=Error'; }}
                        />
                      </button>
                    ))
                  ) : (
                    <div className="col-span-2 text-center text-white/50 py-8">
                      <p className="text-sm">Tidak ada atribut tersedia</p>
                      <p className="text-xs mt-1">Gambar akan ditambahkan kemudian</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
  
          </div>
        </div>
      </div>
    );
};

// 7. TAMBAHKAN 'export default'
export default VTOPage;