import React from 'react';
import { Link } from 'react-router-dom';
import { Youtube, Instagram, MessageCircle, Send, Mail, Phone, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/PCLogo.png';
import './Footer.css';

const Footer = () => {
  const { user } = useAuth();
  return (
    <footer className="footer-futuristic glass animate-fade">
      <div className="container footer-grid gap-12">
        <div className="footer-col animate-fade delay-1">
          <div className="flex items-center gap-4 mb-4">
            <img src={logo} alt="Logo" className="w-20 h-20 object-contain" style={{ borderRadius: '2px' }} />
            <h3 className="footer-brand font-outfit font-bold">PRAJAPATI <span className="text-primary">CLASSES</span></h3>
          </div>
          <p className="footer-desc mt-4">Elevating education through conceptual mastery and futuristic learning methodologies in Pipariya.</p>
          <div className="social-links flex gap-5 mt-8">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon-glow" title="Instagram"><Instagram size={20} /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon-glow" title="YouTube"><Youtube size={20} /></a>
            <a href="https://wa.me/919131601222" target="_blank" rel="noreferrer" className="social-icon-glow" title="WhatsApp"><MessageCircle size={20} /></a>
            <a href="https://t.me" target="_blank" rel="noreferrer" className="social-icon-glow" title="Telegram"><Send size={20} /></a>
          </div>
        </div>
        
        <div className="footer-col animate-fade delay-2">
          <h4 className="footer-heading font-outfit">Sitemap</h4>
          <ul className="footer-links-modern mt-6 space-y-3">
            <li><Link to="/" className="footer-link">Home</Link></li>
            <li><Link to="/about" className="footer-link">About Us</Link></li>
            <li><Link to="/courses" className="footer-link">Courses</Link></li>
            {!user && <li><Link to="/login" className="footer-link">Student Login</Link></li>}
            <li><Link to="/contact" className="footer-link">Contact Us</Link></li>
          </ul>
        </div>
        
        <div className="footer-col animate-fade delay-3">
          <h4 className="footer-heading font-outfit">Contact Us</h4>
          <ul className="footer-contact-modern mt-6 space-y-4">
            <li className="flex gap-4 items-center footer-contact-item">
              <div className="contact-icon-box"><MapPin size={18} /></div>
              <span className="text-sm">Main Market, Near SBI, Pipariya, MP</span>
            </li>
            <li className="flex gap-4 items-center footer-contact-item">
              <div className="contact-icon-box"><Phone size={18} /></div>
              <span className="text-sm font-mono">+91 91316 01222</span>
            </li>
            <li className="flex gap-4 items-center footer-contact-item">
              <div className="contact-icon-box"><Mail size={18} /></div>
              <span className="text-sm">hukumsinghji1203@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom mt-16 py-8 border-t border-glass">
        <p className="font-mono text-center text-xs tracking-widest opacity-50 uppercase">
          &copy; {new Date().getFullYear()} Prajapati Classes. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
