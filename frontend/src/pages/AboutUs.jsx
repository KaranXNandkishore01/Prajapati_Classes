import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundCanvas from '../components/BackgroundCanvas';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import { Target, Eye, Users, ShieldCheck } from 'lucide-react';
import logo from '../assets/PCLogo.png';
import hukum from '../assets/hukum.png';

const AboutUs = () => {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  return (
    <div className="about-wrapper min-h-screen">
      <SEO 
        title="About Us" 
        description="Learn about the legacy of Prajapati Classes Pipariya. Founded by Mr. Hukum Singh Prajapati, we focus on conceptual mastery and producing top-tier results."
      />
      <BackgroundCanvas />
      <Navbar />
      
      <main className="container pt-48 pb-20">
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-col lg-flex-row gap-20 items-center mb-40"
        >
          <motion.div variants={itemVariants} className="lg-w-1/2">
            <div className="badge mb-6">Our Legacy of Academic Excellence</div>
            <div className="flex items-center gap-6 mb-8">
              <img src={logo} alt="Prajapati Logo" className="w-24 h-24 object-contain" style={{ borderRadius: '2px' }} />
              <h1 className="text-gradient text-5xl md-text-7xl font-outfit font-bold tracking-tight">PRAJAPATI <span className="text-glow">CLASSES</span></h1>
            </div>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              At Prajapati Classes, we believe that education is not merely the transmission of facts, but the ignition of a lifelong passion for discovery. For over 15 years, we have stood as a beacon of academic excellence in Pipariya, consistently producing top-tier results in competitive exams and board certifications. 
            </p>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              Founded by the visionary **Mr. Hukum Singh Prajapati**, our institute was built on the foundation of personalised mentorship and conceptual clarity. We don't just teach subjects; we engineer minds. Our unique "Logic-First" approach ensures that students grasp the 'why' before the 'how', making complex scientific and mathematical principles intuitive and accessible.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              Our state-of-the-art digital infrastructure, combined with traditional rigorous discipline, creates a hybrid learning environment that prepares students for the challenges of tomorrow's technological landscape.
            </p>
            <div className="mt-10">
              <Link to="/courses" className="btn btn-primary font-mono text-sm uppercase tracking-widest px-10 py-4">Our Courses</Link>
            </div>
          </motion.div>
          <motion.div variants={itemVariants} className="lg-w-1/2">
            <div className="glass-card p-12 border-primary/20 relative overflow-hidden group hover-scale bg-white shadow-xl">
               <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 filter blur-3xl"></div>
                <div className="flex flex-col items-center mb-8 relative">
                   <div className="mentor-photo-container w-80 h-80 rounded-full border-4 border-primary/30 p-1 bg-white mb-6 shadow-glow relative z-10 overflow-hidden">
                      <img src={hukum} alt="Mr. Hukum Singh Prajapati" className="w-full h-full object-cover rounded-full" />
                   </div>
                   <div className="logo-glow absolute -bottom-2 z-20">
                     <Users size={32} className="text-secondary" />
                   </div>
                </div>
                <h2 className="text-slate-900 text-3xl font-outfit font-bold mb-3">Mr. Hukum Singh Prajapati</h2>
                  <div className="badge badge-secondary mb-6">Director & Chief Academic Strategist</div>
                  <p className="text-muted italic font-outfit opacity-80 leading-relaxed">
                    "Our mission is to bridge the gap between potential and performance. Every student is a unique entity of intelligence; our role is to provide the perfect frequency for that intelligence to resonate and blossom."
                  </p>
               </div>
          </motion.div>
        </motion.section>

        <section className="mb-40">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-outfit font-bold mb-4 text-slate-900">Our Core Principles</h2>
            <p className="text-muted max-w-2xl mx-auto">Foundational principles that drive our teaching methodology and student success.</p>
          </motion.div>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid md-grid-cols-2 lg-grid-cols-4 gap-8"
          >
            {[
              { icon: <Target className="text-primary" size={26} />, title: 'Conceptual Mastery', desc: 'Detailed focus on core scientific and mathematical concepts to ensure complete understanding.', color: '' },
              { icon: <Eye className="text-secondary" size={26} />, title: 'Future-Ready', desc: 'Adapting our teaching methods to stay aligned with the latest educational trends and board patterns.', color: 'secondary' },
              { icon: <Users className="text-accent-purple" size={26} />, title: 'Learning Community', desc: 'An environment where students can collaborate, compete, and grow together.', color: 'purple' },
              { icon: <ShieldCheck className="text-primary" size={26} />, title: 'Discipline & Ethics', desc: 'Maintaining high standards of discipline and transparency in our interactions and assessments.', color: '' }
            ].map((item, idx) => (
              <motion.div key={idx} variants={itemVariants} className={`glass-card p-10 border-glass hover-scale flex flex-col items-center text-center bg-white`}>
                <div className={`icon-glass ${item.color} mb-8 shadow-glow`}>{item.icon}</div>
                <h4 className="font-outfit font-bold mb-4 text-slate-800 uppercase tracking-widest text-sm">{item.title}</h4>
                <p className="text-xs text-muted leading-relaxed opacity-70">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <motion.section 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass-card p-20 relative overflow-hidden text-center bg-white border-glass group shadow-2xl"
        >
          <div className="absolute inset-0 bg-primary/5 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative z-10">
            <h2 className="text-4xl font-outfit font-bold mb-4 text-slate-900">Our Achievement Metrics</h2>
            <div className="h-1.5 w-24 bg-primary mx-auto mb-16 rounded-full shadow-glow"></div>
            
            <div className="grid md-grid-cols-3 gap-16">
               {[
                 { val: '15+', label: 'Years of Excellence' },
                 { val: '5000+', label: 'Successful Graduates' },
                 { val: '95%', label: 'Top-Rank Consistency' }
               ].map((metric, i) => (
                 <div key={i} className="metric-box">
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                      className="text-6xl font-outfit font-bold text-gradient mb-4"
                    >
                      {metric.val}
                    </motion.div>
                    <div className="text-xs uppercase tracking-widest text-muted font-bold">{metric.label}</div>
                 </div>
               ))}
            </div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
