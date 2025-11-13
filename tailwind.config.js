/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'orange': '#FF7F24',
        'biru-dongker': '#2F4157',
        'biru-muda': '#577C8E',
        'abu': '#C7D9E5',
        // --- WARNA BARU DITAMBAHKAN DI SINI ---
        'orange-dark': '#F0660D',     // Orange baru untuk "Cara Kerja"
        'putih-krem': '#FFF5F4',      // Putih baru untuk gradien
        'biru-muda-terang': '#C7D9E5', // Biru muda baru
        'latar-batik': '#F4EFEB',     // Warna overlay batik
      },
      // --- ANIMASI BARU DITAMBAHKAN DI SINI ---
      keyframes: {
        'scroll-up': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' }, // Gulir ke atas
        },
        'scroll-down': {
          '0%': { transform: 'translateY(-50%)' },
          '100%': { transform: 'translateY(0)' }, // Gulir ke bawah
        }
      },
      animation: {
        'scroll-up': 'scroll-up 30s linear infinite',
        'scroll-down': 'scroll-down 30s linear infinite',
      }
    },
  },
  plugins: [
    require('tailwind-scrollbar'),
    // Plugin untuk menghentikan animasi saat hover (group-hover:pause)
    function ({ addVariant }) {
      addVariant('pause', '&:pause');
      addVariant('group-hover:pause', ':merge(.group):hover &');
    }
  ],
}