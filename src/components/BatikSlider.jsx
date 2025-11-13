import React, { useRef, useEffect, useState } from 'react';

// Import gambar-gambar
import BGMen from '../assets/BG_men.png';
import BGWomen1 from '../assets/BG_women1.png';
import BGWomen2 from '../assets/BG_women2.png';
import MenModel1 from '../assets/men_model1.png';
import WmnModelHjb2 from '../assets/wmn_model_hjb2.png';
import WmnModelBtk1 from '../assets/wmn_model_btk1.png';

const BatikSlider = () => {
  const [swiperLoaded, setSwiperLoaded] = useState(false);
  const mainSwiperRef = useRef(null);
  const navSwiperRef = useRef(null);

  const slides = [
    {
      bgImage: BGMen,
      title: 'BUAT BANYAK MODEL',
      description: 'Buat model bernuansa formal, tampil keren dan trendy.',
      cardImage: MenModel1,
      cardTitle: 'Model\nFormal',
      bgGradient: 'linear-gradient(135deg, #1a4d6d 0%, #2d5f7a 50%, #4a8ba8 100%)'
    },
    {
      bgImage: BGWomen1,
      title: 'DESAIN UNIK ANDA',
      description: 'Tampil beda dan memukau dengan desain personal.',
      cardImage: WmnModelHjb2,
      cardTitle: 'Model\nHijab',
      bgGradient: 'linear-gradient(135deg, #8e44ad 0%, #c0392b 50%, #e74c3c 100%)'
    },
    {
      bgImage: BGWomen2,
      title: 'KOLEKSI TERBARU',
      description: 'Jelajahi koleksi batik modern dengan motif tradisional yang dikemas dengan gaya kontemporer dan elegan.',
      cardImage: WmnModelBtk1,
      cardTitle: 'Model\nSelendang',
      bgGradient: 'linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #5d6d7e 100%)'
    }
  ];

  useEffect(() => {
    // Load Swiper CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css';
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);

    // Load Swiper JS
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js';
    script.crossOrigin = 'anonymous';
    script.async = true;

    script.onload = () => {
      setSwiperLoaded(true);
      initializeSwipers();
    };

    script.onerror = () => {
      console.error('Failed to load Swiper library');
    };

    document.body.appendChild(script);

    return () => {
      if (link.parentNode) document.head.removeChild(link);
      if (script.parentNode) document.body.removeChild(script);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initializeSwipers = () => {
    if (!window.Swiper) {
      console.error('Swiper is not loaded');
      return;
    }

    setTimeout(() => {
      try {
        const swiperNav = new window.Swiper('.swiper-nav', {
          slidesPerView: 2.3,
          spaceBetween: 30,
          centeredSlides: true,
          centeredSlidesBounds: true,
          slideToClickedSlide: true,
          freeMode: false,
          breakpoints: {
            320: { slidesPerView: 1.5, spaceBetween: 20, centeredSlides: true, centeredSlidesBounds: true },
            768: { slidesPerView: 2, spaceBetween: 25, centeredSlides: true, centeredSlidesBounds: true },
            1024: { slidesPerView: 2.2, spaceBetween: 30, centeredSlides: true, centeredSlidesBounds: true },
            1200: { slidesPerView: 2.3, spaceBetween: 30, centeredSlides: true, centeredSlidesBounds: true }
          }
        });

        const swiperMain = new window.Swiper('.swiper-main', {
          effect: 'fade',
          fadeEffect: { crossFade: true },
          autoplay: { delay: 5000, disableOnInteraction: false },
          navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
          speed: 800,
        });

        let isNavUpdating = false;
        let isMainUpdating = false;

        swiperMain.on('slideChange', function() {
          if (!isMainUpdating && swiperNav) {
            isNavUpdating = true;
            swiperNav.slideTo(swiperMain.activeIndex, 600);
            setTimeout(() => { isNavUpdating = false; }, 650);
          }
        });

        swiperNav.on('click', function(swiper) {
          const clickedIndex = swiper.clickedIndex;
          if (clickedIndex !== undefined && clickedIndex !== swiperNav.activeIndex) {
            isMainUpdating = true;
            swiperNav.slideTo(clickedIndex, 600);
            swiperMain.slideTo(clickedIndex, 800);
            setTimeout(() => { isMainUpdating = false; }, 850);
          }
        });

        swiperNav.on('slideChange', function() {
          if (!isNavUpdating && !isMainUpdating && swiperMain) {
            isMainUpdating = true;
            swiperMain.slideTo(swiperNav.activeIndex, 800);
            setTimeout(() => { isMainUpdating = false; }, 850);
          }
        });

        mainSwiperRef.current = swiperMain;
        navSwiperRef.current = swiperNav;
      } catch (error) {
        console.error('Error initializing Swiper:', error);
      }
    }, 100);
  };

  return (
    <>
      <style>{`
        /* (styles kept similar to your previous version) */
        * { box-sizing: border-box; }
        .main-slider-container { position: relative; width: 100%; height: 100vh; overflow: hidden; }
        .swiper-main { width: 100%; height: 100%; }
        .swiper-main .swiper-slide { position: relative; display: flex; align-items: center; padding-left: 80px; }
        .slide-background { position: absolute; top:0; left:0; width:100%; height:100%; z-index:1; transition: transform 0.8s ease; }
        .slide-background img { width:100%; height:100%; object-fit:cover; }
        .overlay { position:absolute; top:0; left:0; width:100%; height:100%; z-index:1; pointer-events:none;
          background: linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.18) 100%); }
        .slide-content { position: relative; z-index: 2; max-width: 600px; color: white; }
        .slide-content h1 { font-size:72px; font-weight:900; line-height:1.1; margin-bottom:30px; text-transform:uppercase; }
        .slide-content p { font-size:18px; line-height:1.6; margin-bottom:40px; opacity:0.95; }
        .btn-kreasi { display:inline-flex; gap:15px; padding:18px 40px; border:2px solid white; border-radius:50px; text-decoration:none; }
        .swiper-button-next, .swiper-button-prev { color:white !important; background: rgba(255,255,255,0.2); width:50px; height:50px; border-radius:50%; backdrop-filter: blur(10px); }
        /* IMPORTANT: nav-slider-container is positioned relative to .main-slider-container */
        .nav-slider-container { position: absolute; bottom: 80px; right: 100px; width: 500px; z-index: 10; background: transparent; pointer-events: none; }
        .swiper-nav { width: 100%; height: auto; padding: 20px 0; pointer-events: all; }
        .swiper-nav .swiper-slide { width: 220px; height: 330px; background: white; border-radius: 20px; overflow: hidden; cursor: pointer; transition: all 0.4s; box-shadow: 0 20px 60px rgba(0,0,0,0.3); opacity:0.7; transform:scale(0.9); }
        .swiper-nav .swiper-slide-active { opacity:1; transform:scale(1); box-shadow: 0 0 0 4px rgba(255,255,255,0.9), 0 30px 80px rgba(0,0,0,0.5); }
        .card-image { position: relative; width:100%; height:100%; background: linear-gradient(180deg,#d4e4ed 0%,#e8f1f5 100%); display:flex; align-items:center; justify-content:center; }
        .card-image img { width:100%; height:100%; object-fit:cover; object-position:center top; }
        .card-text { position:absolute; bottom:0; left:0; right:0; padding:25px 20px; z-index:2; }
        .card-text h3 { font-size:28px; font-weight:700; color:#1a4d6d; margin:0; line-height:1.1; white-space:pre-line; text-align:left; }
        @media (max-width: 1024px) {
          .nav-slider-container { width: 100%; right: 0; bottom: 40px; padding: 0 40px; transform: none; }
          .swiper-nav .swiper-slide { width: 180px; height: 270px; }
        }
        @media (max-width: 768px) {
          .nav-slider-container { padding: 0 20px; bottom: 30px; }
          .swiper-nav .swiper-slide { width: 150px; height: 225px; }
        }
      `}</style>

      <div className="main-slider-container">
        <div className="swiper swiper-main">
          <div className="swiper-wrapper">
            {slides.map((slide, index) => (
              <div className="swiper-slide" key={index}>
                <div className="slide-background" style={{ background: slide.bgGradient }}>
                  <img src={slide.bgImage} alt={`Background ${index + 1}`} />
                </div>
                <div className="overlay" />
                <div className="slide-content">
                  <h1>{slide.title}</h1>
                  <p>{slide.description}</p>
                  <a href="#" className="btn-kreasi">Mulai Kreasi</a>
                </div>
              </div>
            ))}
          </div>

          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
        </div>

        {/* ===== Moved nav-slider-container INSIDE main-slider-container so positioning is relative to this section ===== */}
        <div className="nav-slider-container">
          <div className="swiper swiper-nav">
            <div className="swiper-wrapper">
            {slides.map((slide, index) => (
              <div className="swiper-slide" key={index}>
                {/* Container kartu: relative agar overlay absolut relatif ke kartu */}
                <div className="card">
                  {/* Lapis 1: background visual / warna (jika diperlukan) */}
                  <div className="card-bg" aria-hidden="true" />

                  {/* Lapis 2: karakter (gambar) */}
                  <div className="card-image">
                    <img src={slide.cardImage} alt={`Model ${index + 1}`} />
                  </div>

                  {/* Lapis 3: gradient overlay (di atas gambar tapi bawah teks) */}
                  <div className="card-gradient" aria-hidden="true"></div>

                  {/* Lapis 4: teks */}
                  <div className="card-text">
                    <h3>{slide.cardTitle}</h3>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BatikSlider;
