import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AppContext from '../utils/AppContext';
import { FaPlus, FaStar, FaBolt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import '../styles/ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(null);
  const { addToCart } = useContext(AppContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to load product.');
      }
    };
    fetchProduct();
  }, [id]);

  if (error) return <p className="error">{error}</p>;
  if (!product) return <p className="loading">Loading...</p>;

  return (
    <motion.div
      className="product-detail"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Product Image */}
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>

      {/* Product Info */}
      <div className="product-info">
        <h1>{product.title}</h1>
        <div className="rating">
          <FaStar /> {product.rating?.rate || '4.5'} 
          <span className="count">({product.rating?.count || 100} reviews)</span>
        </div>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="description">{product.description}</p>

        <div className="actions">
          <motion.button
            className="btn-add"
            onClick={() => addToCart(product)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaPlus /> Add to Cart
          </motion.button>
          <motion.button
            className="btn-buy"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaBolt /> Buy Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;
