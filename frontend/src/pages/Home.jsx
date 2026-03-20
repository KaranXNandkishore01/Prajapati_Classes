import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundCanvas from '../components/BackgroundCanvas';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import './Home.css';
import { ArrowRight, BookOpen, UserCheck, Trophy, Star, Zap } from 'lucide-react';
import logo from '../assets/PCLogo.png';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const dashboardPath = user?.role === 'headmaster' ? '/headmaster/overview' : '/student';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 70,
        damping: 15,
        duration: 0.8
      }
    }
  };

  return (
    <div className="home-wrapper aurora-bg">
      <SEO 
        title="Home" 
        description="Welcome to Prajapati Classes Pipariya. Nurturing excellence through conceptual clarity in Mathematics and Science."
      />
      <BackgroundCanvas />
      <Navbar />
      
      <main className="home-main">
        {/* Modern Floating Hero Portal */}
        <section className="hero-section container relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="hero-glass-container mx-auto max-w-5xl text-center"
          >
            <motion.div variants={itemVariants} className="badge mb-8 bg-emerald-50 text-secondary border-emerald-100 px-4 py-2 rounded-full" style={{ display: 'inline-flex', alignItems: 'center', background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.2)', color: '#34d399' }}>
              <Star size={14} className="mr-2" /> Premium Education Ecosystem
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="hero-title font-outfit font-black tracking-tight text-slate-900 mb-6">
              Master the Concepts of <br/>
              <span className="text-gradient-emerald-indigo">Tomorrow.</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="hero-description font-outfit text-slate-600 max-w-2xl mx-auto">
              Specialised coaching for Mathematics, Physics, and Advanced Sciences in the heart of Pipariya. We don't just teach; we ignite minds.
            </motion.p>
            
            <motion.div variants={itemVariants} className="hero-actions">
              {user ? (
                <Link to={dashboardPath} className="btn btn-primary font-bold shadow-glow">
                  My Dashboard <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                </Link>
              ) : (
                <Link to="/login" className="btn btn-primary font-bold shadow-glow">
                  Student Login <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                </Link>
              )}
              <Link to="/courses" className="btn btn-outline font-bold">
                Explore Courses
              </Link>
            </motion.div>
          </motion.div>

          {/* Floating decorative elements (visible on larger screens) */}
          <motion.div 
            animate={{ y: [0, -20, 0] }} 
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute p-4 glass rounded-2xl shadow-glow lg-decorative"
            style={{ top: '15%', left: '8%', display: 'none', zIndex: 0 }}
          >
            <Zap size={32} color="#f59e0b" />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0] }} 
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute p-5 glass rounded-2xl shadow-glow lg-decorative"
            style={{ bottom: '15%', right: '8%', display: 'none', zIndex: 0 }}
          >
            <Trophy size={40} color="#10b981" />
          </motion.div>
        </section>

        {/* Bento Grid Feature Section */}
        <section className="container py-32 mt-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-outfit text-5xl font-black tracking-tight text-white">Our Premium Features</h2>
            <p className="text-slate-400 mt-4 text-xl">Engineered for absolute conceptual dominance.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="bento-grid"
          >
            {/* Main Feature - Large Span */}
            <motion.div variants={itemVariants} className="glass-card feature-card bento-col-span-8 bento-row-span-2 bg-gradient-br-1">
              <div className="bento-card-content">
                <div>
                  <div className="icon-glass mb-8" style={{ background: 'rgba(99, 102, 241, 0.1)', borderColor: 'rgba(99, 102, 241, 0.2)'}}>
                    <BookOpen size={32} color="#818cf8" />
                  </div>
                  <h3 className="font-outfit text-3xl font-black mb-4 text-white">Deep Conceptual Clarity</h3>
                  <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                    We transcend mechanical memorization. Our pedagogy is built on visualizing complex scientific and mathematical principles, ensuring you understand the 'why' before the 'how'. This empowers you to tackle any unseen problem with clinical precision.
                  </p>
                </div>
                <div className="mt-12 p-6 rounded-2xl flex items-center gap-6" style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid rgba(255,255,255,0.05)'}}>
                  <div className="bg-primary text-white font-black text-2xl flex items-center justify-center rounded-3xl shrink-0" style={{ width: '64px', height: '64px' }}>15+</div>
                  <div>
                    <h4 className="font-bold text-white text-xl">Years of Expertise</h4>
                    <p className="text-slate-400">Refining our teaching methodology.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sub Feature 1 - Tall Span */}
            <motion.div variants={itemVariants} className="glass-card feature-card bento-col-span-4 bg-gradient-br-2">
              <div className="bento-card-content justify-start">
                <div className="icon-glass mb-6" style={{ background: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
                  <Trophy size={28} color="#34d399" />
                </div>
                <h3 className="font-outfit text-2xl font-black mb-4 text-white">Proven Results</h3>
                <p className="text-slate-400 leading-relaxed block">
                  A legacy of producing top-tier results in competitive entrance tests and board examinations consistently, year over year.
                </p>
              </div>
            </motion.div>

            {/* Sub Feature 2 - Wide Span */}
            <motion.div variants={itemVariants} className="glass-card feature-card bento-col-span-4 bg-gradient-br-3">
              <div className="bento-card-content justify-start">
                <div className="icon-glass purple mb-6" style={{ background: 'rgba(217, 70, 239, 0.1)', borderColor: 'rgba(217, 70, 239, 0.2)' }}>
                  <UserCheck size={28} color="#e879f9" />
                </div>
                <h3 className="font-outfit text-2xl font-black mb-4 text-white">Focused Mentoring</h3>
                <p className="text-slate-400 leading-relaxed block">
                  Strictly limited batch sizes guarantee personalised attention, regular progress tracking, and custom doubt-clearing sessions.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* High-Contrast Quick Access Section */}
        <section className="quick-access rounded-[3rem] mx-auto my-32 relative overflow-hidden shadow-2xl bg-white border border-slate-200" style={{ maxWidth: '90%', padding: '6rem 4rem' }}>
          {/* Subtle glow inside the section */}
          <div className="absolute top-0 right-0 rounded-full" style={{ width: '400px', height: '400px', background: 'var(--primary)', filter: 'blur(120px)', opacity: '0.05', transform: 'translate(30%, -30%)' }}></div>
          
          <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="badge mb-6" style={{ border: '1px solid #10b981', color: '#065f46', background: 'rgba(16, 185, 129, 0.1)' }}>Resource Centre</div>
              <h2 className="font-outfit text-5xl font-black mb-8 text-slate-900 tracking-tight" style={{ color: '#0f172a' }}>Premium Study Resources</h2>
              <p className="mb-10 text-lg leading-relaxed text-black font-medium opacity-90">
                Unlock exclusive, high-quality digital notes, interactive practice papers, and comprehensive previous year question banks. Architected to accelerate your revision and solidify your mastery.
              </p>
              <div className="flex gap-4 flex-wrap">
                <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#cbd5e1', border: '1px solid rgba(255,255,255,0.1)' }}>Digital PDF Notes</span>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#cbd5e1', border: '1px solid rgba(255,255,255,0.1)' }}>Video Solutions</span>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.05)', color: '#cbd5e1', border: '1px solid rgba(255,255,255,0.1)' }}>PYQ Bank</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card p-1 overflow-hidden relative group hover-lift-glow"
              style={{ background: 'rgba(15,23,42,0.6)', borderColor: 'rgba(255,255,255,0.1)' }}
            >
               <div className="portal-preview-bg h-80 flex flex-col items-center justify-center p-8 text-center" style={{ borderRadius: '28px' }}>
                  <div className="logo-glow mb-6 p-4 rounded-2xl" style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <BookOpen size={48} color="#34d399" />
                  </div>
                  <h3 className="text-3xl font-bold mb-6 font-outfit text-white">Interactive Digital Library</h3>
                  <Link to="/notes" className="btn btn-secondary font-outfit" style={{ border: 'none' }}>Access Materials</Link>
               </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Strip */}
        <section className="contact-strip container py-20 mb-20 relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card flex flex-col md-flex-row justify-between items-center gap-12 text-center"
            style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.3)', textAlign: 'left', boxShadow: '0 0 40px rgba(16, 185, 129, 0.1)' }}
          >
            <div>
              <h2 className="font-outfit text-4xl font-black mb-3 text-white">Ready to Start Your Journey?</h2>
              <p className="text-emerald-100 text-xl font-medium" style={{ opacity: 1 }}>Join the Batch of {new Date().getFullYear()} for targeted academic results.</p>
            </div>
            <div className="flex gap-6 flex-wrap justify-center font-outfit">
              <Link to="/contact" className="btn" style={{ background: '#ffffff', color: '#065f46', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}>Contact Us</Link>
              {!user && <Link to="/login" className="btn" style={{ border: '2px solid rgba(255,255,255,0.3)', color: '#ffffff', background: 'transparent' }}>New Admission</Link>}
            </div>
          </motion.div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
