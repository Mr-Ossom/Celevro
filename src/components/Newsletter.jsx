import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiArrowRight, FiCheckCircle } from 'react-icons/fi';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address.');
      return;
    }
    if (!trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
    setEmail('');
  };

  return (
    <section 
      id="newsletter" 
      className="relative w-full py-24 bg-[#050515]/60 overflow-hidden px-6 md:px-12 border-t border-white/5"
    >
      {/* Background radial cyan spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto glassmorphism p-10 md:p-16 flex flex-col items-center text-center gap-8 border-white/10 hover:border-cyan-400/20 shadow-[0_30px_60px_rgba(0,0,0,0.5)] transition-all duration-700">
        
        <div className="flex flex-col gap-3 max-w-xl">
          <span className="font-sans text-[10px] text-cyan-400 tracking-[0.3em] uppercase font-bold">L'ADMISSION PRIVÉE</span>
          <h2 className="font-serif text-3xl md:text-4xl text-white tracking-wide">
            Subscribe to the Private List
          </h2>
          <p className="font-sans text-xs md:text-sm text-gray-400 leading-relaxed font-light mt-2">
            Enter the inner circle of CELÉRO. Gain priority access to limited olfactory batch releases, private collection launches, and sensory exhibitions.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md mt-2"
            >
              <div className="relative w-full">
                <FiMail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-4 outline-none font-sans text-xs tracking-wider text-white placeholder-gray-500 transition-all duration-500 focus:border-cyan-400/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.15)] focus:bg-white/10"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full sm:w-auto font-sans text-xs tracking-[0.2em] uppercase bg-cyan-400 text-black px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] cursor-pointer"
              >
                Join <FiArrowRight className="w-3.5 h-3.5" />
              </button>
              {error && (
                <p className="w-full text-center font-sans text-xs text-red-400 mt-1">
                  {error}
                </p>
              )}
            </motion.form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-3 text-cyan-400 mt-2"
            >
              <FiCheckCircle className="w-10 h-10 animate-bounce" />
              <div className="flex flex-col gap-1">
                <span className="font-serif text-lg text-white font-medium">Welcome to the Circle</span>
                <span className="font-sans text-[10px] text-gray-500 tracking-wider">A confirmation email has been dispatched.</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
