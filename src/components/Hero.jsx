import { motion } from 'framer-motion';
import chatgpt_hero from '../assets/chatgpt_hero.png';

// Custom SVG Blue Flower styled as the decorative floral elements in the reference image
const BlueFlower = ({ className, delay = 0, scale = 1 }) => (
  <motion.svg
    animate={{
      y: [0, -4, 0],
      rotate: [0, 1.5, 0],
    }}
    transition={{
      duration: 6,
      delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
    viewBox="0 0 200 200"
    className={`${className} pointer-events-none select-none z-0`}
    style={{ transform: `scale(${scale})` }}
  >
    <defs>
      <radialGradient id="petalGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#0c4a6e" stopOpacity="0.85" />
        <stop offset="60%" stopColor="#1e3a8a" stopOpacity="0.7" />
        <stop offset="90%" stopColor="#172554" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#02020a" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="centerPistil" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#d97706" stopOpacity="1" />
        <stop offset="40%" stopColor="#92400e" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
      </radialGradient>
    </defs>
    
    <g transform="translate(100, 100)">
      {/* Dynamic petal rotation layers to simulate chrysanthemum/dahlia depth */}
      {[...Array(16)].map((_, i) => (
        <path
          key={i}
          d="M 0 0 C -25 -55 25 -55 0 0 Z"
          fill="url(#petalGlow)"
          transform={`rotate(${i * 22.5})`}
        />
      ))}
      {[...Array(12)].map((_, i) => (
        <path
          key={i}
          d="M 0 0 C -18 -38 18 -38 0 0 Z"
          fill="#1e40af"
          opacity="0.8"
          transform={`rotate(${i * 30 + 15}) scale(0.8)`}
        />
      ))}
      {[...Array(12)].map((_, i) => (
        <path
          key={i}
          d="M 0 0 C -12 -28 12 -28 0 0 Z"
          fill="#3b82f6"
          opacity="0.9"
          transform={`rotate(${i * 30 + 7.5}) scale(0.6)`}
        />
      ))}
      
      <circle cx="0" cy="0" r="14" fill="url(#centerPistil)" />
      <circle cx="0" cy="0" r="5" fill="#f59e0b" />
    </g>
  </motion.svg>
);

export default function Hero() {
  const handleScrollDown = () => {
    const target = document.querySelector('#collection');
    if (target && window.lenis) {
      window.lenis.scrollTo(target, { offset: -80 });
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-[#02020a] overflow-hidden flex flex-col justify-between pt-28 pb-24 px-6 sm:px-12 md:px-20 select-none">
      
      {/* Background cinematic spot glow */}
      <div className="absolute top-[35%] left-[50%] -translate-x-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-blue-700/5 rounded-full blur-[100px] sm:blur-[220px] pointer-events-none" />

      {/* TOP HEADER: Pre-header tagline */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.8, y: 0 }}
        transition={{ duration: 1.2 }}
        className="w-full text-center z-10"
      >
        <span className="font-serif italic text-xs sm:text-sm text-gray-400 tracking-[0.15em] uppercase">
          The Depth of Luxury, The Essence of Power
        </span>
      </motion.div>

      {/* UPPER SECTION: Perfume Bottle & Vertically Stacked Flowers */}
      <div className="relative w-full flex justify-center items-center flex-grow py-8 z-10">
        
        {/* Product Visual Cluster */}
        <div className="relative flex justify-center items-center h-[42vh] sm:h-[48vh] w-full max-w-[280px] sm:max-w-[340px]">
          
          {/* Subtle cyan glow halo behind bottle */}
          <div className="absolute w-[180px] h-[260px] bg-cyan-500/15 rounded-full blur-[70px] pointer-events-none" />

          {/* Floating Perfume Bottle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-[-100] cursor-pointer z-10 flex justify-center items-center w-full h-full"
          >
            <motion.img
              src={chatgpt_hero}
              alt="CELÉRO Luxury Perfume"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-full object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)] filter brightness-105 contrast-105"
            />
          </motion.div>

        </div>
      </div>

      {/* LOWER SECTION: Typographic layout */}
      <div className="w-full max-w-7xl  flex flex-col md:flex-row md:items-end justify-between gap-10 z-10 mb-6 md:mb-10">
        
        {/* Left Side: Stacked Headings & Description Paragraph */}
        <div className="flex flex-col text-left max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-[0.08em] text-white uppercase leading-none">
              CELÉRO
            </h1>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-[0.08em] text-cyan-400 uppercase leading-none mt-1">
              L'ÉLIXIR
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed max-w-md mt-6"
          >
            The Depths Of The Ocean And The Heights Of Sophistication—Where Freshness Meets Intensity, And Allure Lasts Forever.
          </motion.p>
        </div>

        {/* Right Side: Rectangular CTA Button matching the reference photo's layout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="flex justify-start md:justify-end"
        >
          <button
            onClick={handleScrollDown}
            className="w-full sm:w-auto bg-cyan-400 hover:bg-cyan-300 text-black font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] px-12 py-4.5 transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(6,182,212,0.25)] cursor-pointer"
          >
            Discover the Essence
          </button>
        </motion.div>

      </div>

    </section>
  );
}
