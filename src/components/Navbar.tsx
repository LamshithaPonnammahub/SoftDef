
import { Search, ShoppingBag, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  return (
    <header className="navbar container">
      <div className="navbar-logo">
        <span className="logo-icon">🪴</span>
        FloraVision.
      </div>

      <nav className="navbar-links">
        <a href="#" className="nav-link">Home</a>
        <a href="#" className="nav-link active">Our Plants <span>▾</span></a>
        <a href="#" className="nav-link">More</a>
        <a href="#" className="nav-link">Contact</a>
      </nav>

      <div className="navbar-actions">
        <button className="icon-btn" aria-label="Search">
          <Search size={20} />
        </button>
        <button className="icon-btn" aria-label="Cart">
          <ShoppingBag size={20} />
        </button>
        <button className="icon-btn" aria-label="Menu">
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
