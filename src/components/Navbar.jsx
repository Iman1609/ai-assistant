import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../services/firebase';
import { signOut } from 'firebase/auth';

function Navbar({ isDark, setIsDark }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/auth');
  };

  return (
    <nav className="glass py-4 mb-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-sparkly-pink">
          Sparkly ✨
        </Link>
        <div className="flex items-center gap-4 md:gap-6">
          <Link to="/home" className="text-sparkly-pink hover:text-sparkly-purple">
            Home
          </Link>
          {user ? (
            <button
              onClick={handleLogout}
              className="sparkly-button"
            >
              Logout
            </button>
          ) : (
            <Link to="/auth" className="sparkly-button">
              Login
            </Link>
          )}
          <button
            onClick={() => setIsDark(!isDark)}
            className="theme-toggle"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? '🌟' : '✨'}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;