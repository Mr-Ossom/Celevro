import { FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';

export default function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      if (window.lenis) {
        window.lenis.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="w-full bg-[#02020a] border-t border-white/5 py-16 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        
        {/* Upper Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Identity */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <a href="#" className="font-serif text-2xl font-bold tracking-[0.25em] text-white hover:text-cyan-400 transition-colors uppercase">
              CELÉRO
            </a>
            <p className="font-sans text-xs text-gray-500 max-w-sm leading-relaxed font-light">
              An avant-garde house of luxury fragrances. Crafting sensory cinema projected directly onto the skin.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <span className="font-sans text-[10px] text-gray-400 tracking-[0.2em] uppercase font-bold">Navigation</span>
            <div className="grid grid-cols-2 gap-2">
              <a href="#collection" onClick={(e) => scrollToSection(e, '#collection')} className="font-sans text-[11px] text-gray-500 hover:text-cyan-400 transition-colors py-1">Collection</a>
              <a href="#story" onClick={(e) => scrollToSection(e, '#story')} className="font-sans text-[11px] text-gray-500 hover:text-cyan-400 transition-colors py-1">Story</a>
              <a href="#notes" onClick={(e) => scrollToSection(e, '#notes')} className="font-sans text-[11px] text-gray-500 hover:text-cyan-400 transition-colors py-1">Chronology</a>
              <a href="#testimonials" onClick={(e) => scrollToSection(e, '#testimonials')} className="font-sans text-[11px] text-gray-500 hover:text-cyan-400 transition-colors py-1">Testimonials</a>
            </div>
          </div>

          {/* Legal / Policy */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="font-sans text-[10px] text-gray-400 tracking-[0.2em] uppercase font-bold">Information</span>
            <div className="flex flex-col gap-2">
              <a href="#" className="font-sans text-[11px] text-gray-500 hover:text-cyan-400 transition-colors py-1">Privacy Policy</a>
              <a href="#" className="font-sans text-[11px] text-gray-500 hover:text-cyan-400 transition-colors py-1">Terms of Service</a>
            </div>
          </div>

        </div>

        {/* Lower Row (Copyright & Socials) */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5 mt-4">
          <span className="font-sans text-[10px] text-gray-600 tracking-wider">
            © {new Date().getFullYear()} CELÉRO. All rights reserved. Designed for Futuristic Elegance.
          </span>
          
          <div className="flex items-center gap-6">
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 hover:shadow-[0_0_10px_rgba(6,182,212,0.4)] transition-all p-1.5 rounded-full border border-transparent hover:border-cyan-400/20 bg-white/0 hover:bg-cyan-500/5"><FiInstagram className="w-4 h-4" /></a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 hover:shadow-[0_0_10px_rgba(6,182,212,0.4)] transition-all p-1.5 rounded-full border border-transparent hover:border-cyan-400/20 bg-white/0 hover:bg-cyan-500/5"><FiTwitter className="w-4 h-4" /></a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-cyan-400 hover:shadow-[0_0_10px_rgba(6,182,212,0.4)] transition-all p-1.5 rounded-full border border-transparent hover:border-cyan-400/20 bg-white/0 hover:bg-cyan-500/5"><FiFacebook className="w-4 h-4" /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
