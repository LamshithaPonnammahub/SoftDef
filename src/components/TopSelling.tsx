import { ShoppingBag } from 'lucide-react';
import './TopSelling.css';

const plants = [
  {
    id: 1,
    name: 'Aglaonema plant',
    desc: 'The Aglaonema plant, commonly known as Chinese Evergreen, is a popular choice for indoor plant enthusiasts.',
    price: 'Rs. 300/-',
    image: '/images/gen_aglaonema.png'
  },
  {
    id: 2,
    name: 'Desk decoration',
    desc: 'Adding a beautiful desk decoration plant to my workspace, and it has made such a positive difference.',
    price: 'Rs. 380/-',
    image: '/images/i2-removebg-preview.png'
  },
  {
    id: 3,
    name: 'Cactus',
    desc: 'The Cactus plant, commonly known for its resilience and unique appearance.',
    price: 'Rs. 259/-',
    image: '/images/cactus.png'
  },
  {
    id: 4,
    name: 'Bonsai Tree Plant',
    desc: 'A miniature tree that brings harmony and peace to any space.',
    price: 'Rs. 400/-',
    image: '/images/i1.png'
  },
  {
    id: 5,
    name: 'Sansevieria plant',
    desc: 'Also known as snake plant, excellent for purifying air in indoor spaces.',
    price: 'Rs. 450/-',
    image: '/images/gen_sansevieria.png'
  },
  {
    id: 6,
    name: 'Aloe plant',
    desc: 'A succulent plant species of the genus Aloe, known for its medicinal uses.',
    price: 'Rs. 359/-',
    image: '/images/aloe_plant.png'
  }
];

const TopSelling = () => {
  return (
    <section className="top-selling container">
      <div className="section-header center">
        <h2 className="section-title">Our Top Selling Plants</h2>
      </div>

      <div className="top-selling-grid">
        {plants.map((plant) => (
          <div className="top-selling-card" key={plant.id}>
            <div className="card-bg"></div>
            <div className="card-content">
              <div className="img-container">
                <img src={plant.image} alt={plant.name} className="top-selling-img" />
              </div>
              <div className="card-text">
                <h3>{plant.name}</h3>
                <p>{plant.desc}</p>
                <div className="card-footer">
                  <span className="price">{plant.price}</span>
                  <button className="icon-btn-border-small" aria-label="Add to cart">
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopSelling;
