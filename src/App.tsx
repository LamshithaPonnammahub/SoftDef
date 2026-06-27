
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrendyPlants from './components/TrendyPlants';
import TopSelling from './components/TopSelling';
import Reviews from './components/Reviews';
import BestCollection from './components/BestCollection';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="global-bg-blur"></div>

      <div className="top-bg-section">
        <Navbar />
        <Hero />
        <TrendyPlants />
      </div>

      <main>
        <TopSelling />
        <Reviews />
        <BestCollection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
