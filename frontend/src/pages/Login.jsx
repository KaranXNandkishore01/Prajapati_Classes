import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import BackgroundCanvas from '../components/BackgroundCanvas';
import SEO from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/PCLogo.png';
import api from '../utils/api';
import './Login.css';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user, login } = useAuth();

  useEffect(() => {
    if (user) {
      if (user.role === 'headmaster') {
        navigate('/headmaster');
      } else {
        navigate('/student');
      }
    }
  }, [user, navigate]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isRegistering) {
        await api.post('/auth/register', { name, email, password, role: 'student' });
        setIsRegistering(false);
        alert('Registration successful! Please login.');
      } else {
        const user = await login(email, password);
        if (user.role === 'headmaster') {
          navigate('/headmaster');
        } else {
          navigate('/student');
        }
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper min-h-screen">
      <SEO 
        title={isRegistering ? "Student Registration" : "Portal Login"} 
        description="Access the Prajapati Classes educational portal. Login as a student or faculty member to manage your academic journey."
      />
      <BackgroundCanvas />
      <Navbar />
      
      <main className="container pt-48 pb-20 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="glass-card login-card-advanced p-12 md-p-20 max-w-2xl w-full relative overflow-hidden border border-primary/20 shadow-[0_0_50px_rgba(0,0,0,0.3)]"
        >
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60"></div>
          
          <div className="login-header text-center mb-10">
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              src={logo} 
              alt="Logo" 
              className="w-32 h-32 mx-auto mb-6 logo-glow" 
            />
            <h1 className="text-3xl font-outfit font-bold text-white tracking-tight">
              {isRegistering ? 'Student' : 'Account'}{' '}
              <span className="text-primary text-glow">{isRegistering ? 'Registration' : 'Login'}</span>
            </h1>
            <p className="text-muted text-sm mt-2 font-mono uppercase tracking-widest opacity-60">
              {isRegistering ? 'New Enrollment' : 'Authentication Required'}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="glass border-red-500/40 p-5 rounded-2xl mb-12 bg-red-500/10 backdrop-blur-md overflow-hidden"
              >
                <p className="text-red-500 text-xs font-mono text-center tracking-wider">{error}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {!isRegistering && (
            <div className="role-switcher-container">
              <div className={`role-switcher ${role === 'headmaster' ? 'is-headmaster' : ''}`}>
                <div className="role-indicator"></div>
                <button 
                  type="button"
                  className={`role-btn ${role === 'student' ? 'active' : ''}`}
                  onClick={() => setRole('student')}
                >
                  Student
                </button>
                <button 
                  type="button"
                  className={`role-btn ${role === 'headmaster' ? 'active' : ''}`}
                  onClick={() => setRole('headmaster')}
                >
                  Headmaster
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-8">
            <AnimatePresence mode="popLayout">
              {isRegistering && (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="form-group mb-0"
                >
                  <label className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block font-bold opacity-70">Identified As</label>
                  <input 
                    type="text" 
                    className="form-control text-lg py-5 hover:bg-white/5 border-primary/20 focus:border-primary transition-all" 
                    placeholder="Legal Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="form-group mb-0">
              <label className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block font-bold opacity-70">Email Address</label>
              <input 
                type="email" 
                className="form-control text-lg py-5 hover:bg-white/5 border-primary/20 focus:border-primary font-mono transition-all" 
                placeholder="identity@prajapati.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="form-group mb-0">
              <label className="text-xs uppercase tracking-[0.3em] text-primary mb-4 block font-bold opacity-70">Password</label>
              <input 
                type="password" 
                className="form-control text-lg py-5 hover:bg-white/5 border-primary/20 focus:border-primary transition-all" 
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit" 
              disabled={loading}
              className={`btn w-full py-6 text-base uppercase tracking-[0.4em] font-mono font-black shadow-glow mt-6 transition-all ${role === 'headmaster' && !isRegistering ? 'btn-secondary' : 'btn-primary'}`}
            >
              {loading ? 'Processing...' : (isRegistering ? 'Register' : 'Login')}
            </motion.button>
          </form>
          
          <div className="mt-16 pt-10 border-t border-white/5 text-center">
            <p className="text-xs text-muted font-mono tracking-[0.1em]">
              {isRegistering ? 'Already have an account?' : "Don't have an account?"} 
              <button 
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setError('');
                }} 
                className="text-primary font-bold ml-3 hover:text-white transition-all uppercase tracking-[0.2em] border-b-2 border-primary/20 hover:border-primary"
              >
                {isRegistering ? 'Login now' : 'Enroll now'}
              </button>
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Login;
