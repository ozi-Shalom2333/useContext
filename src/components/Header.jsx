import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import AppContext from '../utils/AppContext';
import { FaHome, FaShoppingCart, FaBars, FaTimes, FaHeart, FaUser, FaSearch } from 'react-icons/fa';
import '../styles/header.css';

const Header = () => {
  const { cart } = useContext(AppContext);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm);
    // You can navigate to a search results page here
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <Link to="/" className="logo">MyShop</Link>

        {/* Search Bar */}
        <form className="search-bar" onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)} 
          />
          <button type="submit"><FaSearch /></button>
        </form>

        {/* Desktop Navigation */}
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
            <FaHome /> Home
          </Link>
          <Link to="/wishlist" className="nav-link" onClick={() => setMenuOpen(false)}>
            <FaHeart /> Wishlist
          </Link>
          <Link to="/account" className="nav-link" onClick={() => setMenuOpen(false)}>
            <FaUser /> Account
          </Link>
          <Link to="/cart" className="nav-link" onClick={() => setMenuOpen(false)}>
            <FaShoppingCart /> Cart 
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>

      
        <button 
          className="menu-toggle" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  );
};

export default Header;
