
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import './TrendyPlants.css';

const TrendyPlants: React.FC = () => {
  return (
    <section className="trendy-plants container">
      <div className="section-header">
        <h2 className="section-title">Our Trendy plants</h2>
      </div>

      <div className="trendy-cards-container">
        {/* Card 1 */}
        <div className="glass-panel trendy-card">
          <div className="trendy-img-wrapper">
            <img src="/images/desk_plant_1.png" alt="Desk decoration plant" className="trendy-img" />
          </div>
          <div className="trendy-info">
            <h3>For Your Desks Decorations</h3>
            <p>I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!</p>
            <div className="price-row">
              <span className="price">Rs. 599/-</span>
            </div>
            <div className="card-actions">
              <button className="btn btn-outline">Explore</button>
              <button className="icon-btn-border" aria-label="Add to cart">
                <ShoppingBag size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="glass-panel trendy-card reverse">
          <div className="trendy-img-wrapper">
            <img src="/images/i1.png" alt="Succulent desk plant" className="trendy-img" />
          </div>
          <div className="trendy-info">
            <h3>For Your Desks Decorations</h3>
            <p>The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming.</p>
            <div className="price-row">
              <span className="price">Rs. 399/-</span>
            </div>
            <div className="card-actions">
              <button className="btn btn-outline">Explore</button>
              <button className="icon-btn-border" aria-label="View Details">
                <ArrowUpRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendyPlants;
