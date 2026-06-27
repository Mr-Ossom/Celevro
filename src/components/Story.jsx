import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiAward, FiClock, FiShield } from 'react-icons/fi';
import storyImage from '../assets/story_ingredients.png';

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef(null);
  const parallaxImgRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !parallaxImgRef.current || !textRef.current || !cardsRef.current) return;

    // Parallax scroll on story image
    const parallax = gsap.fromTo(parallaxImgRef.current,
      { y: -40 },
      {
        y: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      }
    );

    // Text & card entrance trigger
    const reveal = gsap.fromTo(
      [textRef.current, ...cardsRef.current.children],
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        }
      }
    );

    return () => {
      if (parallax.scrollTrigger) parallax.scrollTrigger.kill();
      parallax.kill();
      if (reveal.scrollTrigger) reveal.scrollTrigger.kill();
      reveal.kill();
    };
  }, []);

  const features = [
    {
      icon: <FiAward className="w-5 h-5 text-cyan-400" />,
      title: 'Premium Ingredients',
      desc: 'Sourced globally, from Bulgarian white rose to rare Indian deep vetiver.',
    },
    {
      icon: <FiClock className="w-5 h-5 text-cyan-400" />,
      title: 'Long Lasting Scent',
      desc: 'Extrait de Parfum concentration ensuring a continuous release of olfactory layers.',
    },
    {
      icon: <FiShield className="w-5 h-5 text-cyan-400" />,
      title: 'Timeless Craftsmanship',
      desc: 'Hand-blended in small micro-batches and matured for six months in obsidian vessels.',
    },
  ];

  return (
    <section 
      id="story" 
      ref={sectionRef} 
      className="relative w-full py-24 md:py-32 bg-[#02020a] overflow-hidden px-6 md:px-12 border-t border-white/5"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-12 items-center gap-12 lg:gap-20">
        
        {/* LEFT COLUMN: Narrative & philosophy cards */}
        <div className="md:col-span-7 flex flex-col gap-8">
          
          <div ref={textRef} className="flex flex-col gap-4">
            <span className="font-sans text-[10px] text-cyan-400 tracking-[0.3em] uppercase font-bold">NOTRE PHILOSOPHIE</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide">
              Cinematic Scent, Eternal Elegance
            </h2>
            <p className="font-sans text-sm text-gray-400 leading-relaxed font-light mt-4 max-w-2xl">
              CELÉRO was born from a desire to merge avant-garde visual styling with the timeless traditions of luxury perfumery. We view fragrance not as a mere cosmetic accessory, but as an invisible film, a sensory cinematic campaign projected directly onto the skin.
            </p>
          </div>

          {/* Philosophy list */}
          <div ref={cardsRef} className="flex flex-col gap-4 mt-4">
            {features.map((feat, idx) => (
              <div 
                key={idx}
                className="glassmorphism p-5 flex gap-4 items-start hover:border-cyan-400/30 transition-all duration-500"
              >
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center">
                  {feat.icon}
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-lg text-white font-medium">
                    {feat.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT COLUMN: Cinematic Image Container with Parallax */}
        <div className="md:col-span-5 relative w-full h-[450px] md:h-[600px] rounded-[30px] overflow-hidden border border-white/10 shadow-2xl bg-black/30 group">
          {/* Cyan glow overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#02020a] via-transparent to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-cyan-900/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10" />

          {/* Parallax Image */}
          <div className="absolute inset-0 w-full h-[120%] -top-[10%]">
            <img 
              ref={parallaxImgRef}
              src={storyImage} 
              alt="Luxury Perfume Craftsmanship" 
              className="w-full h-full object-cover filter brightness-90 contrast-105 transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
