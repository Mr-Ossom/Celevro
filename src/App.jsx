import LenisScroller from './components/LenisScroller';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SignatureCollection from './components/SignatureCollection';
import Story from './components/Story';
import FragranceNotes from './components/FragranceNotes';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <>
      {/* Smooth Scroller (Lenis) */}
      <LenisScroller />

      {/* Magnetic Glowing Custom Cursor */}
      <CustomCursor />

      {/* Header Navigation */}
      <Navbar />

      {/* Cinematic Main Layout */}
      <main className="w-full flex flex-col">
        {/* Fullscreen Hero */}
        <Hero />

        {/* Product Showcase */}
        <SignatureCollection />

        {/* Narrative & Philosophy */}
        <Story />

        {/* Chronological Ingredient Notes */}
        <FragranceNotes />

        {/* Client Reviews */}
        <Testimonials />

        {/* Newsletter Box */}
        <Newsletter />
      </main>

      {/* Footer Branding Links */}
      <Footer />
    </>
  );
}

export default App;
