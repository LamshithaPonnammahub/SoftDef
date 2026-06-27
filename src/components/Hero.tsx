
import { Play, ChevronRight, Star } from 'lucide-react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section className="hero container">
      <div className="hero-content">
        <h1>Earth’s Exhale</h1>
        <p>Earth's Exhale symbolizes the purity and vitality of the earth's natural environment and its essential role in sustaining life.</p>

        <div className="hero-actions">
          <button className="btn btn-outline">Buy Now</button>
          <button className="btn btn-video">
            <span className="play-icon-wrapper">
              <Play size={16} fill="currentColor" />
            </span>
            Watch Video
          </button>
        </div>

        <div className="glass-panel review-card">
          <div className="review-header">
            <div className="avatar">
              <img src="https://ui-avatars.com/api/?name=Ronee+Jeel&background=375338&color=fff" alt="Ronee Jeel" />
            </div>
            <div className="review-meta">
              <h4>Ronee Jeel</h4>
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
              </div>
            </div>
          </div>
          <p className="review-text">I've recently bought this plant, and they are real! Very vibrant and healthy.</p>
        </div>
      </div>

      <div className="hero-visuals">
                        <div className="glass-panel feature-card">
          <img src="/images/gen_aglaonema.png" alt="Aglaonema plant" className="feature-img" />
          <div className="feature-info">
            <span className="feature-category">Indoor Plant</span>
            <div className="feature-title-row">
              <h3>Aglaonema plant</h3>
              <ChevronRight size={20} />
            </div>
            <button className="btn btn-outline btn-sm">Buy Now</button>
          </div>
          <div className="dots-indicator">
            <div className="dot active"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
