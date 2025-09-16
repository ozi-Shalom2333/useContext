import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaStar, FaStarHalfAlt, FaRegStar, FaShoppingCart } from 'react-icons/fa';
import '../styles/products.css';

// Rating component
const Rating = ({ value, count }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (value >= i) {
      stars.push(<FaStar key={i} />);
    } else if (value >= i - 0.5) {
      stars.push(<FaStarHalfAlt key={i} />);
    } else {
      stars.push(<FaRegStar key={i} />);
    }
  }

  return (
    <div className="rating">
      <span className="stars">{stars}</span>
      <span className="rating-value">{value.toFixed(1)}</span>
      <span className="rating-count">({count} reviews)</span>
    </div>
  );
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
      } catch (err) {
        setError('Failed to load products. Please try again.');
      }
    };
    fetchProducts();
  }, []);

  if (error) return <p className="error">{error}</p>;

  return (
    <motion.div
      className="products-grid"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {products.map((product) => (
        <motion.div
          key={product.id}
          className="product-card"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          <img src={product.image} alt={product.title} />
          <h3>{product.title.slice(0, 25)}...</h3>
          <p className="price">${product.price.toFixed(2)}</p>

          {/* Rating */}
          {product.rating && (
            <Rating value={product.rating.rate} count={product.rating.count} />
          )}

          <div className="product-actions">
            <Link to={`/product/${product.id}`} className="btn-details">
              View Details
            </Link>
            <button className="btn-cart">
              <FaShoppingCart /> Add to Cart
            </button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Products;
