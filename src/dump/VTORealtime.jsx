// VTORealtimeComponent.jsx
// Install terlebih dahulu: npm install @mediapipe/pose @mediapipe/camera_utils

import { useState, useRef, useEffect } from 'react';
import { Pose } from '@mediapipe/pose';
import { Camera } from '@mediapipe/camera_utils';

const VTORealtimeComponent = ({ 
  selectedModel, 
  selectedPattern, 
  selectedModelItem,
  modelThumbnails 
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const poseRef = useRef(null);
  const cameraRef = useRef(null);
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [clothImage, setClothImage] = useState(null);
  const [clothWithPattern, setClothWithPattern] = useState(null);
  const [error, setError] = useState(null);
  const [poseData, setPoseData] = useState(null);

  // API URL
  const API_URL = 'http://localhost:5000/api';

  // Initialize MediaPipe Pose
  useEffect(() => {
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

    return () => {
      if (cameraRef.current) {
        cameraRef.current.stop();
      }
    };
  }, []);

  // Process pose results
  const onPoseResults = (results) => {
    if (!results.poseLandmarks) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw video frame
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Extract landmarks
    const landmarks = results.poseLandmarks;
    
    // Get key points
    const leftShoulder = landmarks[11]; // LEFT_SHOULDER
    const rightShoulder = landmarks[12]; // RIGHT_SHOULDER
    const leftHip = landmarks[23]; // LEFT_HIP
    const rightHip = landmarks[24]; // RIGHT_HIP
    const leftElbow = landmarks[13]; // LEFT_ELBOW
    const rightElbow = landmarks[14]; // RIGHT_ELBOW

    // Calculate measurements
    const shoulderWidth = Math.abs(rightShoulder.x - leftShoulder.x) * canvas.width;
    const hipWidth = Math.abs(rightHip.x - leftHip.x) * canvas.width;
    const torsoHeight = Math.abs(leftShoulder.y - leftHip.y) * canvas.height;
    const centerX = (leftShoulder.x + rightShoulder.x) / 2 * canvas.width;
    const topY = leftShoulder.y * canvas.height;

    // Apply crop based on selectedModel
    applyCrop(ctx, landmarks, canvas.width, canvas.height);

    // Draw cloth if available
    if (clothWithPattern && selectedModelItem) {
      drawClothOnBody(ctx, {
        leftShoulder,
        rightShoulder,
        leftHip,
        rightHip,
        leftElbow,
        rightElbow
      }, canvas.width, canvas.height);
    }

    // Store pose data
    setPoseData({
      shoulderWidth,
      hipWidth,
      torsoHeight,
      centerX,
      topY,
      landmarks
    });
  };

  // Apply crop berdasarkan mode tampilan
  const applyCrop = (ctx, landmarks, width, height) => {
    let cropRegion = { x: 0, y: 0, w: width, h: height };

    switch (selectedModel) {
      case 'face': {
        // Crop ke area wajah
        const nose = landmarks[0];
        const leftEye = landmarks[2];
        const rightEye = landmarks[5];
        
        const faceWidth = Math.abs(rightEye.x - leftEye.x) * width * 3;
        const faceHeight = faceWidth * 1.3;
        
        cropRegion = {
          x: (nose.x * width) - faceWidth / 2,
          y: (nose.y * height) - faceHeight / 2,
          w: faceWidth,
          h: faceHeight
        };
        break;
      }
      case 'half': {
        // Crop ke half body (kepala sampai pinggang)
        const nose = landmarks[0];
        const leftHip = landmarks[23];
        
        const bodyWidth = width * 0.6;
        const bodyHeight = Math.abs(nose.y - leftHip.y) * height * 1.2;
        
        cropRegion = {
          x: width / 2 - bodyWidth / 2,
          y: nose.y * height - bodyHeight * 0.1,
          w: bodyWidth,
          h: bodyHeight
        };
        break;
      }
      case 'full': {
        // Full body - no crop, tapi zoom out
        cropRegion = { x: 0, y: 0, w: width, h: height };
        break;
      }
    }

    // Apply crop transformation
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = width;
    tempCanvas.height = height;
    
    tempCtx.drawImage(ctx.canvas, 0, 0);
    
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(
      tempCanvas,
      cropRegion.x, cropRegion.y, cropRegion.w, cropRegion.h,
      0, 0, width, height
    );
  };

  // Draw cloth on body dengan perspective transform
  const drawClothOnBody = (ctx, keypoints, canvasWidth, canvasHeight) => {
    if (!clothWithPattern) return;

    const img = new Image();
    img.src = clothWithPattern;
    
    img.onload = () => {
      const { leftShoulder, rightShoulder, leftHip, rightHip } = keypoints;
      
      // Calculate cloth dimensions
      const shoulderWidth = Math.abs(rightShoulder.x - leftShoulder.x) * canvasWidth;
      const torsoHeight = Math.abs(leftShoulder.y - leftHip.y) * canvasHeight;
      
      // Scale cloth
      const clothWidth = shoulderWidth * 1.3;
      const clothHeight = torsoHeight * 1.2;
      
      // Calculate position
      const centerX = (leftShoulder.x + rightShoulder.x) / 2 * canvasWidth;
      const topY = leftShoulder.y * canvasHeight;
      
      // Draw dengan perspective transform
      ctx.save();
      
      // Set transform untuk perspective
      const sx = leftShoulder.x * canvasWidth;
      const sy = leftShoulder.y * canvasHeight;
      const ex = rightShoulder.x * canvasWidth;
      const ey = rightShoulder.y * canvasHeight;
      const sx2 = leftHip.x * canvasWidth;
      const sy2 = leftHip.y * canvasHeight;
      const ex2 = rightHip.x * canvasWidth;
      const ey2 = rightHip.y * canvasHeight;
      
      // Simple perspective transform using setTransform
      const angle = Math.atan2(ey - sy, ex - sx);
      
      ctx.translate(centerX, topY);
      ctx.rotate(angle);
      
      // Apply slight skew untuk efek 3D
      const skewFactor = (sx2 - sx) / canvasWidth;
      ctx.transform(1, 0, skewFactor * 0.3, 1, 0, 0);
      
      // Draw cloth with alpha blending
      ctx.globalAlpha = 0.9;
      ctx.drawImage(
        img,
        -clothWidth / 2,
        0,
        clothWidth,
        clothHeight
      );
      
      ctx.restore();
    };
  };

  // Start camera
  const startCamera = async () => {
    try {
      setError(null);
      setIsProcessing(true);

      if (!videoRef.current || !poseRef.current) {
        throw new Error('Video or Pose not initialized');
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
      console.error('Error starting camera:', err);
      setError('Tidak dapat mengakses kamera. Pastikan izin kamera diberikan.');
      setIsProcessing(false);
    }
  };

  // Stop camera
  const stopCamera = () => {
    if (cameraRef.current) {
      cameraRef.current.stop();
      cameraRef.current = null;
    }
    setIsCameraActive(false);
    
    // Clear canvas
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  // Process cloth image ketika model item dipilih
  useEffect(() => {
    if (selectedModelItem) {
      processClothImage(selectedModelItem);
    }
  }, [selectedModelItem]);

  // Apply pattern ke cloth ketika pattern dipilih
  useEffect(() => {
    if (clothImage && selectedPattern) {
      applyPatternToCloth();
    }
  }, [selectedPattern, clothImage]);

  const processClothImage = async (modelItem) => {
    try {
      setIsProcessing(true);
      
      // Fetch cloth image
      const response = await fetch(modelItem.image);
      const blob = await response.blob();
      
      // Create FormData
      const formData = new FormData();
      formData.append('cloth_image', blob);
      formData.append('width', '400');
      formData.append('height', '500');
      
      // Send to backend
      const result = await fetch(`${API_URL}/process-cloth`, {
        method: 'POST',
        body: formData
      });
      
      const data = await result.json();
      
      if (data.success) {
        setClothImage(data.cloth_data);
        setClothWithPattern(data.cloth_data); // Initially no pattern
      }
      
      setIsProcessing(false);
    } catch (err) {
      console.error('Error processing cloth:', err);
      setError('Gagal memproses gambar baju');
      setIsProcessing(false);
    }
  };

  const applyPatternToCloth = async () => {
    if (!clothImage || !selectedPattern) return;

    try {
      // Create canvas untuk combine cloth + pattern
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      const clothImg = new Image();
      const patternImg = new Image();
      
      clothImg.src = clothImage;
      patternImg.src = selectedPattern.image;
      
      await Promise.all([
        new Promise(resolve => clothImg.onload = resolve),
        new Promise(resolve => patternImg.onload = resolve)
      ]);
      
      canvas.width = clothImg.width;
      canvas.height = clothImg.height;
      
      // Draw pattern first
      ctx.drawImage(patternImg, 0, 0, canvas.width, canvas.height);
      
      // Apply cloth as mask (multiply blend mode)
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(clothImg, 0, 0);
      
      // Restore alpha from cloth
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(clothImg, 0, 0);
      
      // Convert to base64
      const combinedImage = canvas.toDataURL('image/png');
      setClothWithPattern(combinedImage);
      
    } catch (err) {
      console.error('Error applying pattern:', err);
    }
  };

  return {
    videoRef,
    canvasRef,
    isCameraActive,
    isProcessing,
    error,
    poseData,
    startCamera,
    stopCamera,
    setError
  };
};

export default VTORealtimeComponent;