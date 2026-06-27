import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import topBg from '../assets/collection_2.png';
import heartBg from '../assets/collection_3.png';
import baseBg from '../assets/collection_1.png';

gsap.registerPlugin(ScrollTrigger);

export default function FragranceNotes() {
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);

  useEffect(() => {
    if (!cardsContainerRef.current || !sectionRef.current) return;

    const cards = cardsContainerRef.current.querySelectorAll('.note-card');
    if (!cards.length) return;

    const trigger = gsap.fromTo(cards,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1.4,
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

  const notes = [
    {
      level: 'Top Notes',
      timing: 'Immediate Impression (0 - 15 Mins)',
      ingredients: ['White Rose Petals', 'Frosted Citrus', 'Bergamot'],
      desc: 'The initial sensory strike. Light, effervescent compounds that vaporize rapidly, offering a crisp floral introduction that wakes the senses.',
      bg: topBg,
      accent: 'border-cyan-400/20 shadow-[0_0_20px_rgba(6,182,212,0.05)] hover:border-cyan-400/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]',
      labelColor: 'text-cyan-400',
    },
    {
      level: 'Heart Notes',
      timing: 'The Core Philosophy (15 Mins - 4 Hours)',
      ingredients: ['Blue Vetiver', 'Wild Iris', 'Smoky Accord'],
      desc: 'The defining character. These notes emerge as the top notes dissipate, creating a full-bodied, complex harmony that forms the signature of CELÉRO.',
      bg: heartBg,
      accent: 'border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.05)] hover:border-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
      labelColor: 'text-blue-400',
    },
    {
      level: 'Base Notes',
      timing: 'The Eternal Trail (4 - 24 Hours)',
      ingredients: ['Obsidian Wood', 'Dark Vanilla', 'Smoky Amber'],
      desc: 'The lingering shadow. Heavy molecules that anchor the fragrance. They slow down the evaporation rate of lighter notes, leaving an unforgettable trail.',
      bg: baseBg,
      accent: 'border-indigo-500/20 shadow-[0_0_20px_rgba(99,102,241,0.05)] hover:border-indigo-500/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]',
      labelColor: 'text-indigo-400',
    },
  ];

  return (
    <section 
      id="notes" 
      ref={sectionRef} 
      className="relative w-full py-24 md:py-32 bg-[#050515]/60 overflow-hidden px-6 md:px-12 border-t border-white/5"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-[#02020b]/40 pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4">
          <span className="font-sans text-[10px] text-cyan-400 tracking-[0.3em] uppercase font-bold">L'ARCHITECTURE OLFACTIVE</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide max-w-2xl">
            Fragrance Chronology
          </h2>
          <p className="font-sans text-sm text-gray-400 max-w-xl leading-relaxed font-light mt-2">
            A luxury scent evolves over time. Witness the layered timeline of top, heart, and base notes as they react with your skin.
          </p>
        </div>

        {/* Notes Grid */}
        <div 
          ref={cardsContainerRef}
          className="grid md:grid-cols-3 gap-8"
        >
          {notes.map((note, idx) => (
            <div 
              key={idx}
              className={`note-card glassmorphism relative min-h-[400px] flex flex-col justify-between overflow-hidden group p-8 ${note.accent}`}
            >
              {/* Background Artificially Tinted Image */}
              <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden rounded-[30px]">
                {/* Visual blur filter on background image */}
                <img 
                  src={note.bg} 
                  alt="" 
                  className="w-full h-full object-cover scale-125 filter blur-[15px] opacity-15 transition-transform duration-1000 group-hover:scale-135 brightness-110"
                />
                {/* Vignette mask overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#02020a] via-[#02020a]/80 to-[#02020a]/20" />
              </div>

              {/* Card Contents */}
              <div className="relative z-10 flex flex-col gap-8">
                <div className="flex flex-col gap-2">
                  <span className={`font-sans text-[10px] ${note.labelColor} tracking-[0.25em] uppercase font-bold`}>
                    {note.level}
                  </span>
                  <span className="font-sans text-[9px] text-gray-500 uppercase tracking-wider font-light">
                    {note.timing}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {note.ingredients.map((ing, i) => (
                    <span 
                      key={i} 
                      className="font-sans text-[10px] text-white/90 border border-white/10 bg-white/5 rounded-full px-3.5 py-1.5 backdrop-blur-sm"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex flex-col gap-4 mt-8">
                <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
                  {note.desc}
                </p>
                <div className="w-full h-[1px] bg-white/10 group-hover:bg-cyan-500/30 transition-colors duration-500" />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
