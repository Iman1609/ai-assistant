import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';

function Home() {
  return (
    <div className="home-container">
      <div className="sparkle-overlay" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="dashboard-container"
      >
        <motion.div
          className="hero-card glass"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="sparkly-title">Welcome to Sparkly ✨</h1>
          <p className="hero-tagline">
            Your AI-powered friend for dazzling social media! 🚀 Chat, create stunning images, and craft amazing ideas with a sprinkle of magic! 🌟
          </p>
          <Link
            to="/auth"
            className="sparkly-button get-started-button"
          >
            Get Started
          </Link>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  );
}

export default Home;