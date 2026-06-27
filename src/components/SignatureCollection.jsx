import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiShoppingBag } from 'react-icons/fi';

import col1 from '../assets/collection_1.png';
import col2 from '../assets/collection_2.png';
import col3 from '../assets/collection_3.png';
import col4 from '../assets/collection_4.png';

gsap.registerPlugin(ScrollTrigger);

export default function SignatureCollection() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  const products = [
    {
      id: 1,
      name: 'CELÉRO Noir',
      notes: 'Cedarwood • Black Pepper • Bergamot',
      price: '$260.00',
      image: col1,
      badge: 'Signature',
    },
    {
      id: 2,
      name: 'CELÉRO Glace',
      notes: 'Frozen Mint • Lavender • Marine Accord',
      price: '$220.00',
      image: col2,
      badge: 'Fresh',
    },
    {
      id: 3,
      name: 'CELÉRO Indigo',
      notes: 'Dark Fig • Saffron • Patchouli',
      price: '$280.00',
      image: col3,
      badge: 'Intense',
    },
    {
      id: 4,
      name: 'CELÉRO L\'Étoile',
      notes: 'Citrus Blossom • Amberwood • Vetiver',
      price: '$250.00',
      image: col4,
      badge: 'Futuristic',
    },
  ];

  useEffect(() => {
    if (!containerRef.current || !sectionRef.current) return;

    const cards = containerRef.current.querySelectorAll('.collection-card');
    if (!cards.length) return;

    const trigger = gsap.fromTo(cards,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        }
      }
    );

    return () => {
      if (trigger.scrollTrigger) trigger.scrollTrigger.kill();
      trigger.kill();
    };
  }, []);

  return (
    <section 
      id="collection" 
      ref={sectionRef} 
      className="relative w-full py-24 md:py-32 bg-[#050515]/60 overflow-hidden px-6 md:px-12 border-t border-white/5"
    >
      {/* Background glow shadow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-sans text-[10px] text-cyan-400 tracking-[0.3em] uppercase font-bold">L'ART DE LA PARFUMERIE</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide">
              Signature Collection
            </h2>
          </div>
          <p className="font-sans text-sm text-gray-400 max-w-md leading-relaxed font-light">
            Each flacon represents a distinct sensory dimension, meticulously composed with rare ingredients and enclosed in architectural glass.
          </p>
        </div>

        {/* Carousel / Grid Wrapper */}
        <div 
          ref={containerRef}
          className="flex md:grid md:grid-cols-4 gap-6 overflow-x-auto md:overflow-x-visible no-scrollbar pb-8 md:pb-0 scroll-smooth snap-x snap-mandatory"
        >
          {products.map((product) => (
            <div 
              key={product.id}
              className="collection-card snap-center shrink-0 w-[80vw] sm:w-[50vw] md:w-auto glassmorphism p-5 flex flex-col justify-between group cursor-pointer hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] transition-all duration-500 hover:scale-[1.03]"
            >
              {/* Product Image Panel */}
              <div className="relative rounded-[20px] bg-black/40 overflow-hidden flex items-center justify-center p-6 h-[260px] md:h-[220px] lg:h-[280px]">
                <span className="absolute top-3 left-3 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[9px] uppercase tracking-widest text-cyan-400 backdrop-blur-md">
                  {product.badge}
                </span>
                
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="h-full object-contain filter brightness-105 transition-transform duration-700 group-hover:scale-110 drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
                />
                
                {/* Dark/Cyan overlay */}
                <div className="absolute inset-0 bg-cyan-950/0 group-hover:bg-cyan-950/10 transition-colors duration-500" />
              </div>

              {/* Product Info */}
              <div className="flex flex-col gap-4 mt-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-xl text-white group-hover:text-cyan-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="font-sans text-[11px] text-gray-500 tracking-wider">
                    {product.notes}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="font-serif text-lg text-white font-medium">
                    {product.price}
                  </span>
                  
                  <button className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 group-hover:border-cyan-400 bg-white/5 group-hover:bg-cyan-400 group-hover:text-black transition-all duration-500 active:scale-90">
                    <FiShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
