import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundCanvas from '../components/BackgroundCanvas';
import SEO from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Lock, ChevronRight, Search, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Notes = () => {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/notes');
      setNotes(data);
    } catch (err) {
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="notes-wrapper min-h-screen">
      <SEO 
        title="Study Materials" 
        description="Access our exclusive digital study material library. Chapter-wise PDF notes, practice papers, and expert resources for students."
      />
      <BackgroundCanvas />
      <Navbar />
      
      <main className="container pt-48 pb-20">
        <header className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="badge mb-4">Study Material Library</div>
            <h1 className="text-gradient text-5xl md:text-7xl font-outfit font-bold mb-6">Academic <span className="text-glow">Resources</span></h1>
            <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed font-outfit">Well-structured study materials designed to improve understanding and exam performance.</p>
          </motion.div>
        </header>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          {!user ? (
            <>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl font-outfit font-bold mb-8 text-white">Digital Resource Centre</h2>
                <p className="text-muted mb-8 leading-relaxed">Our resource library features chapter-wise summaries, important diagrams, and practice question sets. Perfect for regular study and quick revision before exams.</p>
                
                <div className="space-y-6 mb-12">
                  <div className="flex gap-5 items-center glass-card p-5 border border-white/10 group hover-scale">
                    <div className="feature-icon-box shadow-glow">
                      <FileText className="text-primary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-outfit font-bold text-white uppercase tracking-wider text-sm">Chapter-wise PDF Notes</h4>
                      <p className="text-xs text-muted mt-1 opacity-70">Concise summaries of core topics and concepts.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-5 items-center glass-card p-5 border border-white/10 group hover-scale">
                    <div className="feature-icon-box" style={{borderColor: 'var(--secondary)'}}>
                      <Download className="text-secondary" size={24} />
                    </div>
                    <div>
                      <h4 className="font-outfit font-bold text-white uppercase tracking-wider text-sm">Practice Question Banks</h4>
                      <p className="text-xs text-muted mt-1 opacity-70">Tried and tested collection of important questions and PYQs.</p>
                    </div>
                  </div>
                </div>
                
                <Link to="/login" className="btn btn-primary px-10">
                  Student Login <ChevronRight size={18} className="ml-2" />
                </Link>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="glass-card p-10 relative overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.4)] border border-primary/20 flex flex-col items-center justify-center text-center h-full min-h-[400px]"
              >
                  <div className="icon-bg-glow mb-8 p-6 glass border-primary/20 rounded-full ring-2 ring-primary/20 shadow-glow">
                    <Lock size={64} className="text-primary animate-pulse" />
                  </div>
                  <h3 className="text-3xl font-outfit font-bold text-white mb-4">Student Resources</h3>
                  <p className="text-muted text-base max-w-sm opacity-90 leading-relaxed font-outfit">
                    Full access to our study material library requires a valid student login.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6 mt-12 w-full max-w-xs justify-center mx-auto">
                    <Link to="/login" className="btn btn-primary px-8 flex-1">Login Now</Link>
                    <Link to="/contact" className="btn btn-outline px-8 flex-1">Admission</Link>
                  </div>
              </motion.div>
            </>
          ) : (
            <div className="lg:col-span-2 space-y-12">
               <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-6"
               >
                  <h2 className="text-4xl font-outfit font-bold text-white">Study Materials Library</h2>
                  <div className="relative flex-1 max-w-md">
                     <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                     <input 
                        type="text" 
                        placeholder="Search by title or subject..." 
                        className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 text-white placeholder-slate-500 backdrop-blur-md transition-all shadow-sm focus:bg-white/10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                     />
                  </div>
               </motion.div>

               <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    key="loader"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex justify-center py-20"
                  >
                    <Loader2 className="animate-spin text-primary" size={48} />
                  </motion.div>
                ) : (
                  <motion.div 
                    key="results"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                  >
                    {filteredNotes.length > 0 ? filteredNotes.map(note => (
                      <motion.div 
                        key={note._id} 
                        variants={itemVariants}
                        className="glass-card p-6 border border-white/10 shadow-xl hover:shadow-[0_0_30px_rgba(var(--primary-rgb),0.2)] transition-all group flex flex-col justify-between rounded-[2rem] hover-lift-glow"
                      >
                         <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-rose-500/10 text-rose-400 border border-rose-500/20 rounded-xl flex items-center justify-center">
                               <FileText size={24} />
                            </div>
                            <div className="flex-1 overflow-hidden">
                               <h4 className="font-outfit font-bold text-white truncate">{note.title}</h4>
                               <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest leading-none">{note.subject}</span>
                            </div>
                         </div>
                         <motion.a 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            href={`http://localhost:5000/${note.filePath.replace(/\\/g, '/')}`} 
                            target="_blank" 
                            rel="noreferrer"
                            className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-primary transition-all shadow-lg"
                         >
                            <Download size={18} /> Download PDF
                         </motion.a>
                      </motion.div>
                    )) : (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="col-span-full p-20 text-center glass-card border-dashed border-white/20 rounded-[2.5rem] bg-white/5"
                      >
                         <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">No materials found matching your search</p>
                      </motion.div>
                    )}
                  </motion.div>
                )}
               </AnimatePresence>
            </div>
          )}
        </div>

        <section className="faq-section mt-40">
           <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
           >
             <h2 className="text-3xl font-outfit font-bold mb-2 text-slate-800">Frequently Asked Questions</h2>
             <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
           </motion.div>
           
           <div className="grid md-grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card p-8 border border-white/10 shadow-sm"
              >
                 <h4 className="font-outfit font-bold mb-4 text-primary tracking-wide">How to access resources?</h4>
                 <p className="text-muted text-sm leading-relaxed">Study materials are exclusively available to enrolled students of Prajapati Classes. Make sure you are logged in to see the library.</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card p-8 border border-white/10 shadow-sm"
              >
                 <h4 className="font-outfit font-bold mb-4 text-primary tracking-wide">Device Compatibility?</h4>
                 <p className="text-muted text-sm leading-relaxed">Our portal is accessible on all mobile and desktop devices for a seamless learning experience.</p>
              </motion.div>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Notes;
