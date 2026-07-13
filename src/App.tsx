import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedCollection from './components/FeaturedCollection';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import Loader from './components/Loader';

function App() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Collections />
        <WhyChooseUs />
        <FeaturedCollection />
        <Reviews />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;
