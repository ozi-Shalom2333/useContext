import { motion } from 'framer-motion';
import { FaArrowRight, FaTags } from 'react-icons/fa';
import '../styles/Hero.css';

const Hero = () => {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Text Section */}
      <motion.div
        className="hero-text"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h1>
          Welcome to <span>MyShop</span>
        </h1>
        <p>
          Discover amazing products at unbeatable prices. Shop the latest trends and exclusive deals today.
        </p>
        <div className="hero-buttons">
          <motion.a
            href="/shop"
            className="primary"
            whileHover={{ scale: 1.05 }}
          >
            Shop Now <FaArrowRight />
          </motion.a>
          <motion.a
            href="/deals"
            className="secondary"
            whileHover={{ scale: 1.05 }}
          >
            View Deals <FaTags />
          </motion.a>
        </div>
      </motion.div>

      {/* Image Section */}
      <motion.div
        className="hero-image"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <img
          src='public/shopping illustrtaion.webp'
          alt="Shopping illustration"
        />
      </motion.div>
    </motion.section>
  );
};

export default Hero;
