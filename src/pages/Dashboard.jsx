import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../services/firebase';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import Chatbot from '../components/Chatbot';
import ImageGenerator from '../components/ImageGenerator';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';

function Dashboard() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth.currentUser) {
      navigate('/auth');
      return;
    }

    const fetchPosts = async () => {
      const postsCollection = collection(db, `users/${auth.currentUser.uid}/posts`);
      const postsSnapshot = await getDocs(postsCollection);
      const postsList = postsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPosts(postsList);
    };

    fetchPosts();
  }, [navigate]);

  const handleDelete = async (postId) => {
    await deleteDoc(doc(db, `users/${auth.currentUser.uid}/posts`, postId));
    setPosts(posts.filter(post => post.id !== postId));
  };

  return (
    <div className="home-container">
      <div className="sparkle-overlay" />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="dashboard-container"
      >
        <h2 className="sparkly-title dashboard-title">Sparkly Dashboard ✨</h2>
        <p className="hero-tagline">
          Unleash your creativity with AI-powered chats, images, and more! 🚀
        </p>
        <div className="components-flex">
          <motion.div
            className="component-card glass"
            whileHover={{ scale: 1.02, boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)' }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <ImageGenerator />
          </motion.div>
          <motion.div
            className="component-card glass"
            whileHover={{ scale: 1.02, boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)' }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <Chatbot />
          </motion.div>
        </div>
        <div className="posts-grid">
          {posts.map(post => (
            <motion.div
              key={post.id}
              className="glass post-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * posts.indexOf(post) }}
            >
              <p className="text-pastel-gradient-end text-sm md:text-base">{post.content}</p>
              {post.image && <img src={post.image} alt="Post" className="mt-2 rounded w-full max-w-[300px] md:max-w-[400px] mx-auto" />}
              <button
                onClick={() => handleDelete(post.id)}
                className="mt-2 bg-red-500 text-white px-3 py-1 text-sm md:px-4 md:py-2 rounded-full hover:bg-red-600 transition duration-300"
              >
                Delete
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <Footer />
    </div>
  );
}

export default Dashboard;