import React, { useState, useRef } from 'react';

// --- Ikon SVG ---
// (Disesuaikan dengan warna tema "Oranye" Anda)

const IconFiles = () => (
  <svg className="w-12 h-12 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
  </svg>
);

const IconUploadCloud = () => (
  <svg className="w-16 h-16 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

const IconCheckCircle = () => (
  <svg className="w-16 h-16 text-green-500" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const IconFileGeneric = () => (
  <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
     <path d="M5.5 14a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 0-.5.5v2zM6 12h1v1H6v-1z"/>
     <path d="M4 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H4zm0 1h8a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z"/>
  </svg>
);

const IconX = () => (
  <svg className="w-5 h-5 text-gray-400 hover:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// --- Komponen Utama ---
const FileUploader = () => {
  // State untuk mengelola UI
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);
  // State baru: 'idle', 'file-selected', 'uploading', 'completed'
  const [status, setStatus] = useState('idle');
  const [progress, setProgress] = useState(0);

  // Ref untuk input file yang tersembunyi
  const fileInputRef = useRef(null);
  const uploadIntervalRef = useRef(null);

  // --- Fungsi Simulasi Unggahan ---
  const simulateUpload = (fileToUpload) => {
    if (!fileToUpload) return;
    
    setProgress(0);
    setStatus('uploading');

    if (uploadIntervalRef.current) {
      clearInterval(uploadIntervalRef.current);
    }

    uploadIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(uploadIntervalRef.current);
          uploadIntervalRef.current = null;
          // Tampilkan status "completed" selama 2 detik, lalu reset
          setStatus('completed');
          setTimeout(() => {
            clearUpload();
          }, 2000); // Reset setelah 2 detik
          return 100;
        }
        return prev + 10;
      });
    }, 200); // Interval 200ms agar lebih cepat
  };
  
  // --- Fungsi Reset ---
  const clearUpload = () => {
    if (uploadIntervalRef.current) {
      clearInterval(uploadIntervalRef.current);
      uploadIntervalRef.current = null;
    }
    setFile(null);
    setStatus('idle');
    setProgress(0);
    setIsDragging(false);
    // Kosongkan input file
    if(fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  // --- Event Handler ---
  
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (status !== 'uploading') setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setStatus('file-selected'); // <-- PERUBAHAN ALUR: Ke 'file-selected'
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setStatus('file-selected'); // <-- PERUBAHAN ALUR: Ke 'file-selected'
    }
  };
  
  const handleBrowseClick = () => {
    fileInputRef.current.click();
  };

  // Handler untuk tombol "Upload" utama
  const handleUploadClick = () => {
    if (status === 'idle') {
      // Jika 'idle', tombol ini membuka browser file
      handleBrowseClick();
    } else if (status === 'file-selected' && file) {
      // Jika file sudah dipilih, tombol ini memulai unggahan
      simulateUpload(file);
    }
  };
  
  const getFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    // Hapus bg-purple-50 agar bisa di-embed di section lain
    <div className="flex items-center justify-center font-sans file-uploader-wrapper">
      
      {/* Kontainer Uploader Utama */}
      {/* Menggunakan CSS Variables dari UploadSection.css */}
      <div className="rounded-2xl shadow-xl w-full max-w-lg p-6 file-uploader-bg">

        {/* --- STATE 5: COMPLETED --- */}
        {/* Tampilan ini menggantikan SEMUA konten, sesuai video */}
        {status === 'completed' ? (
          <div className="flex flex-col items-center justify-center h-48">
            <IconCheckCircle />
            <p className="mt-4 text-lg font-semibold file-uploader-text">
              File successfully uploaded!
            </p>
          </div>
        ) : (
          <>
            {/* --- STATE 1 & 2: IDLE & DRAGGING (Drop Zone) --- */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative flex flex-col items-center justify-center w-full p-10 border-2 border-dashed rounded-xl transition-all duration-300
              ${isDragging ? 'border-orange-600 bg-orange-50' : 'file-uploader-border'}
              ${status !== 'idle' ? 'opacity-50' : ''}
              `}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileSelect}
                className="hidden"
                disabled={status !== 'idle'}
              />
              
              {isDragging ? (
                <>
                  <IconUploadCloud />
                  <p className="mt-4 text-lg font-semibold text-orange-700">Drop 'em right here!</p>
                </>
              ) : (
                <>
                  <IconFiles />
                  <p className="mt-4 text-lg font-semibold file-uploader-text">
                    Drag & drop images, videos, or any file
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    atau{' '}
                    <span 
                      onClick={handleBrowseClick} 
                      className="font-medium cursor-pointer hover:underline file-uploader-text-highlight"
                    >
                      browse files
                    </span>
                    {' '}di komputer Anda
                  </p>
                </>
              )}
            </div>

            {/* --- STATE 3: FILE-SELECTED (Preview) --- */}
            {/* Muncul di bawah drop zone saat file dipilih */}
            {status === 'file-selected' && file && (
              <div className="w-full mt-4">
                <div className="flex items-center gap-3 p-3 border rounded-lg file-uploader-border">
                  <div className="flex-shrink-0">
                    <IconFileGeneric />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-medium truncate file-uploader-text">{file.name}</p>
                    <p className="text-sm text-gray-500">{getFileSize(file.size)}</p>
                  </div>
                  <button onClick={clearUpload} className="flex-shrink-0">
                    <IconX />
                  </button>
                </div>
              </div>
            )}
            
            {/* --- STATE 4: UPLOADING (Progress Bar) --- */}
            {/* Menggantikan preview saat mengunggah */}
            {status === 'uploading' && file && (
              <div className="w-full mt-4">
                <div className="flex items-center gap-3 p-3 border rounded-lg file-uploader-border">
                  <div className="flex-shrink-0">
                    <IconFileGeneric />
                  </div>
                  <div className="flex-grow min-w-0">
                    <p className="text-sm font-medium truncate file-uploader-text">{file.name}</p>
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-orange-600 h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-sm font-semibold file-uploader-text">
                    {progress}%
                  </div>
                </div>
              </div>
            )}
        
            {/* Tombol "Upload" di bagian bawah */}
            {/* Hanya muncul saat 'idle' atau 'file-selected' */}
            {(status === 'idle' || status === 'file-selected') && (
              <button
                onClick={handleUploadClick}
                disabled={status === 'file-selected' && !file}
                className="w-full mt-6 text-white font-semibold py-3 px-6 rounded-full transition-all file-uploader-button disabled:opacity-50"
              >
                {status === 'file-selected' ? 'Upload File' : 'Upload'}
              </button>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default FileUploader;