import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Transformations from './components/Transformations';
import About from './components/About';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <Transformations />
        <About />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}

export default App;
