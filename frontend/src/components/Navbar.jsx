import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, LogIn, Menu, X, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/PCLogo.png';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const toggleMenu = () => setIsOpen(!isOpen);

  const dashboardPath = user?.role === 'headmaster' ? '/headmaster/overview' : '/student';

  return (
    <nav className="navbar-wrapper animate-fade">
      <div className={`navbar glass-card ${isOpen ? 'menu-open' : ''}`}>
        <div className="nav-content flex justify-between items-center w-full">
          <Link to="/" className="brand flex items-center gap-3" onClick={() => setIsOpen(false)}>
            <div className="logo-glow">
              <img src={logo} alt="Prajapati Classes Logo" className="w-14 h-14 object-contain" style={{ borderRadius: '2px' }} />
            </div>
            <span className="brand-text font-outfit font-black uppercase tracking-widest">Prajapati <span className="text-primary">Classes</span></span>
          </Link>
          
          {/* Desktop Links */}
          <div className="nav-links">
            <Link to="/" className="nav-link font-outfit">Home</Link>
            <Link to="/courses" className="nav-link font-outfit">Courses</Link>
            <Link to="/notes" className="nav-link font-outfit">Notes</Link>
            <Link to="/about" className="nav-link font-outfit">About Us</Link>
            <Link to="/contact" className="nav-link font-outfit">Contact Us</Link>
            
            {user ? (
              <Link to={dashboardPath} className="btn btn-primary font-outfit text-sm uppercase tracking-widest px-6 py-2">
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary font-mono text-sm uppercase tracking-widest px-6 py-2">
                <LogIn size={16} />
                Login
              </Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <button className="mobile-toggle text-white" onClick={toggleMenu}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`mobile-menu ${isOpen ? 'active' : ''} glass`}>
          <div className="mobile-links flex flex-col items-center gap-6 p-10">
            <Link to="/" className="nav-link" onClick={toggleMenu}>Home</Link>
            <Link to="/courses" className="nav-link" onClick={toggleMenu}>Courses</Link>
            <Link to="/notes" className="nav-link" onClick={toggleMenu}>Notes</Link>
            <Link to="/about" className="nav-link" onClick={toggleMenu}>About Us</Link>
            <Link to="/contact" className="nav-link" onClick={toggleMenu}>Contact Us</Link>
            {user ? (
              <Link to={dashboardPath} className="btn btn-primary w-full text-center" onClick={toggleMenu}>My Dashboard</Link>
            ) : (
              <Link to="/login" className="btn btn-primary w-full text-center" onClick={toggleMenu}>Student Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
