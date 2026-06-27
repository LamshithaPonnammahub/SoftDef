import { ArrowLeft, ArrowRight } from 'lucide-react';
import './BestCollection.css';

const BestCollection = () => {
  return (
    <section className="best-collection container">
      <div className="section-header center">
        <h2 className="section-title">Our Best o2</h2>
      </div>

      <div className="collection-banner">
        <div className="collection-img-wrapper">
          <img src="/images/gen_aglaonema.png" alt="O2 Plant" className="collection-img" />
        </div>
        <div className="collection-content">
          <h3>We Have Small And Best O2 Plants Collection's</h3>
          <p>
            O2 plant, commonly plants, often referred to as "O2 plants," are those that are best at producing oxygen. These are great for indoor air purification and aesthetics.
          </p>
          <p>
            These plants can help filter out pollutants and toxins from the air, such as formaldehyde, benzene, and trichloroethylene. This helps improve indoor air quality and helps to breathe.
          </p>
          <div className="collection-actions">
            <button className="btn btn-outline btn-sm">Explore</button>
            <div className="carousel-controls">
              <button className="icon-btn-border-small" aria-label="Previous">
                <ArrowLeft size={16} />
              </button>
              <button className="icon-btn-border-small" aria-label="Next">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="collection-pagination">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </section>
  );
};

export default BestCollection;
