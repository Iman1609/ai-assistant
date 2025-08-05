import { useState } from 'react';
import { auth } from '../services/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="container mx-auto p-4 flex justify-center items-center min-h-screen"
    >
      <div className="glass p-8 rounded-lg max-w-md w-full bg-gradient-to-br from-pastel-gradient-start/20 to-pastel-gradient-end/20">
        <h2 className="text-3xl font-poppins font-bold text-sparkly-purple mb-6">
          {isSignUp ? 'Sign Up' : 'Login'}
        </h2>
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full p-3 rounded bg-white/10 text-pastel-gradient-end border border-sparkly-purple focus:outline-none focus:ring-2 focus:ring-sparkly-pink"
            required
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full p-3 rounded bg-white/10 text-pastel-gradient-end border border-sparkly-purple focus:outline-none focus:ring-2 focus:ring-sparkly-pink"
            required
          />
          <button
            type="submit"
            className="w-full bg-sparkly-pink text-white p-3 rounded-full hover:bg-sparkly-purple transition duration-300"
          >
            {isSignUp ? 'Sign Up' : 'Login'}
          </button>
        </form>
        <p className="text-pastel-gradient-end mt-4 text-center">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sparkly-pink hover:underline ml-1"
          >
            {isSignUp ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </div>
    </motion.div>
  );
}

export default Auth;