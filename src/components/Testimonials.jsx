import { motion } from 'framer-motion';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "CELÉRO Noir is an absolute masterpiece. The transition from spicy bergamot to dark vanilla leaves a magnetic, cinematic trail.",
      author: "Aurelia Valen",
      role: "Fashion Director, Paris",
    },
    {
      quote: "The frosted blue bottle is a work of pure architectural art. The scent of marine mint combined with iris is incredibly sophisticated.",
      author: "Julian K.",
      role: "Creative Director, Tokyo",
    },
    {
      quote: "I have never experienced a fragrance that lasts this long. One spray of CELÉRO Indigo in the morning lingers beautifully into the night.",
      author: "Marcus D.",
      role: "Fine Art Curator, New York",
    },
    {
      quote: "Futuristic elegance at its absolute finest. The electric blue glow matches the premium campaign aesthetic. A sensory revolution.",
      author: "Elena Rossi",
      role: "Luxury Brand Consultant, Milan",
    },
  ];

  // Double the list for seamless infinite horizontal scrolling marquee
  const marqueeItems = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section 
      id="testimonials" 
      className="relative w-full py-24 bg-[#02020a] overflow-hidden border-t border-white/5"
    >
      {/* Background soft ambient glows */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-4 px-6">
          <span className="font-sans text-[10px] text-cyan-400 tracking-[0.3em] uppercase font-bold">L'ÉVALUATION ÉLÉGANTE</span>
          <h2 className="font-serif text-4xl md:text-5xl text-white tracking-wide">
            Resonance & Acclaim
          </h2>
          <p className="font-sans text-sm text-gray-400 max-w-lg leading-relaxed font-light">
            Read the experiences of modern curators who have made CELÉRO their signature olfactory statement.
          </p>
        </div>

        {/* Infinite Marquee Container */}
        <div className="relative w-full overflow-hidden py-4 flex before:absolute before:left-0 before:top-0 before:h-full before:w-20 sm:before:w-40 before:bg-gradient-to-r before:from-[#02020a] before:to-transparent before:z-10 after:absolute after:right-0 after:top-0 after:h-full after:w-20 sm:after:w-40 after:bg-gradient-to-l after:from-[#02020a] after:to-transparent after:z-10">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{
              repeat: Infinity,
              duration: 28,
              ease: 'linear',
            }}
            className="flex gap-6 whitespace-nowrap min-w-full"
          >
            {marqueeItems.map((item, idx) => (
              <div 
                key={idx}
                className="glassmorphism w-[300px] sm:w-[380px] p-6 sm:p-8 shrink-0 flex flex-col justify-between gap-6 border-white/10 hover:border-cyan-400/30 hover:shadow-[0_0_20px_rgba(6,182,212,0.1)] transition-colors duration-500"
              >
                <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed italic whitespace-normal font-light">
                  "{item.quote}"
                </p>
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-white tracking-wide font-medium">
                    {item.author}
                  </span>
                  <span className="font-sans text-[10px] text-cyan-400/80 tracking-wider">
                    {item.role}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
