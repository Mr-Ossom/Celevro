import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiShoppingBag } from 'react-icons/fi';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collection', href: '#collection' },
    { name: 'Story', href: '#story' },
    { name: 'Notes', href: '#notes' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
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
    <>
      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 px-6 sm:px-12 py-6 ${
        scrolled ? 'bg-[#02020b]/80 backdrop-blur-md py-4' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="font-serif text-2xl font-bold tracking-[0.25em] text-white hover:text-cyan-400 transition-colors uppercase">
            CELÉRO
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="font-sans text-xs tracking-[0.2em] text-gray-400 hover:text-cyan-400 transition-all duration-300 uppercase relative py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-400 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="relative p-2 text-white hover:text-cyan-400 transition-colors">
              <FiShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 text-black text-[9px] font-bold rounded-full flex items-center justify-center font-sans">
                0
              </span>
            </button>
            <button className="font-sans text-xs tracking-[0.2em] uppercase border border-white/20 hover:border-cyan-400 bg-white/5 hover:bg-cyan-500/10 text-white rounded-full px-6 py-2.5 transition-all duration-500 hover:scale-105 active:scale-95">
              Explore
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex items-center gap-4 md:hidden">
            <button className="relative p-2 text-white hover:text-cyan-400 transition-colors mr-2">
              <FiShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-cyan-400 transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 w-full h-screen bg-[#02020b]/98 backdrop-blur-2xl z-30 flex flex-col justify-center items-center px-6 md:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, idx) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="font-serif text-3xl tracking-[0.15em] text-white hover:text-cyan-400 transition-all uppercase"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="mt-6 font-sans text-xs tracking-[0.2em] uppercase border border-white/20 hover:border-cyan-400 bg-white/5 text-white rounded-full px-10 py-4 transition-all duration-500"
              >
                Explore Collection
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
