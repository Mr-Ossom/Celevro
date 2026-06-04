import { motion } from 'framer-motion';
import { FiDroplet, FiHeart, FiAnchor } from 'react-icons/fi';
import chatgptHero from '../assets/chatgpt_hero.png';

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
    <section className="relative w-full h-screen bg-[#02020a] overflow-hidden flex items-center justify-center">
      
      {/* Background Campaign Visual (Uploaded reference screenshot) */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <img 
          src={chatgptHero} 
          className="w-full h-full object-cover object-center opacity-70" 
          alt="CELÉRO Perfume Campaign Campaign"
        />
        {/* Soft atmospheric gradient masking to merge image edges into the dark layout */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#02020a] via-transparent to-[#02020a]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#02020a]/20 via-transparent to-[#02020a]/20" />
      </div>

      {/* HERO TEXT OVERLAY */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4">
        
        {/* TOP TAGLINE */}
        <motion.p 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-white/90 italic tracking-wide text-sm md:text-lg font-serif mb-2 md:mb-4 text-center"
        >
          The Depth of Luxury, The Essence of Power
        </motion.p>

        {/* HUGE BACKGROUND TEXT */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="
            relative
            text-[5rem]
            sm:text-[7rem]
            md:text-[10rem]
            lg:text-[14rem]
            xl:text-[16rem]
            leading-none
            font-serif
            text-white
            tracking-wide
            drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]
            select-none
            text-center
          "
        >
          CELÉRO
        </motion.h1>

        {/* LEFT GLASS CARD */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="
            absolute
            left-4
            md:left-12
            bottom-24
            md:bottom-32
            max-w-[320px]
            backdrop-blur-xl
            bg-white/5
            border border-white/10
            rounded-[30px]
            p-6
            shadow-2xl
            hidden md:block
            text-left
          "
        >
          <p className="text-white/80 text-sm md:text-lg leading-relaxed font-serif">
            The Depths Of The Ocean And The Heights Of Sophistication—
            Where Freshness Meets Intensity, And Allure Lasts Forever.
          </p>

          <button
            onClick={handleScrollDown}
            className="
              mt-6
              w-full
              bg-white
              text-black
              rounded-full
              py-3
              text-sm
              md:text-base
              font-semibold
              hover:scale-105
              transition-all
              duration-500
              cursor-pointer
            "
          >
            Discover the Essence
          </button>
        </motion.div>

        {/* NOTE CARDS */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="
            absolute
            right-4
            md:right-12
            bottom-20
            md:bottom-28
            flex
            gap-3
            backdrop-blur-xl
            bg-white/5
            border border-white/10
            rounded-[25px]
            p-4
            shadow-2xl
            hidden md:flex
          "
        >
          {["Top Note", "Heart Note", "Base Note"].map((item, index) => (
            <div
              key={index}
              className="
                w-[90px]
                md:w-[120px]
                h-[90px]
                md:h-[110px]
                rounded-2xl
                bg-white/5
                border border-white/10
                flex
                flex-col
                items-center
                justify-center
                text-center
                hover:scale-105
                transition-all
                duration-500
                cursor-pointer
              "
            >
              <div className="w-10 h-10 rounded-full bg-white/10 mb-2 flex items-center justify-center text-cyan-400">
                {item === "Top Note" && <FiDroplet className="w-4 h-4" />}
                {item === "Heart Note" && <FiHeart className="w-4 h-4" />}
                {item === "Base Note" && <FiAnchor className="w-4 h-4" />}
              </div>

              <p className="text-white text-xs md:text-sm font-serif">
                {item}
              </p>
            </div>
          ))}
        </motion.div>

        {/* MOBILE STACK: Displays cards clean at the bottom on narrow screens */}
        <div className="flex flex-col gap-4 w-full px-4 absolute bottom-24 md:hidden">
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[24px] p-5 shadow-2xl text-center">
            <p className="text-white/80 text-sm leading-relaxed font-serif">
              The Depths Of The Ocean And The Heights Of Sophistication—Where Freshness Meets Intensity, And Allure Lasts Forever.
            </p>
            <button 
              onClick={handleScrollDown}
              className="mt-4 w-full bg-white text-black rounded-full py-2.5 text-xs font-semibold hover:scale-105 transition-all duration-300"
            >
              Discover the Essence
            </button>
          </div>
          
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-[20px] p-3 flex gap-2 justify-center shadow-2xl">
            {["Top Note", "Heart Note", "Base Note"].map((item, index) => (
              <div key={index} className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center text-cyan-400">
                  {item === "Top Note" && <FiDroplet className="w-3 h-3" />}
                  {item === "Heart Note" && <FiHeart className="w-3 h-3" />}
                  {item === "Base Note" && <FiAnchor className="w-3 h-3" />}
                </div>
                <span className="text-white text-[10px] font-serif">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SCROLL INDICATOR */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-6 flex flex-col items-center cursor-pointer z-20"
          onClick={handleScrollDown}
        >
          <p className="text-white/80 text-sm tracking-[0.2em] mb-2 uppercase text-[9px] font-sans">
            Scroll to Explore
          </p>

          <div className="w-6 h-10 rounded-full border border-white/30 flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-3 rounded-full bg-white" 
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
