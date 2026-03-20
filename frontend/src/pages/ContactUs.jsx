import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundCanvas from '../components/BackgroundCanvas';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Instagram, Youtube, MessageCircle, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import api from '../utils/api';

const ContactUs = () => {
  const [formData, setFormData] = React.useState({ name: '', email: '', subject: '', content: '' });
  const [status, setStatus] = React.useState({ loading: false, success: false, error: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: '' });
    try {
      await api.post('/feedback/public', formData);
      setStatus({ loading: false, success: true, error: '' });
      setFormData({ name: '', email: '', subject: '', content: '' });
      setTimeout(() => setStatus(s => ({ ...s, success: false })), 5000);
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.response?.data?.message || 'Submission failed' });
    }
  };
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
    <div className="contact-wrapper min-h-screen">
      <SEO 
        title="Contact Us" 
        description="Get in touch with Prajapati Classes Pipariya. Reach out for course enquiries, admissions, or any academic support."
      />
      <BackgroundCanvas />
      <Navbar />
      
      <main className="container pt-48 pb-32">
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-32"
        >
          <div className="badge mb-6 px-6 py-2">Get in Touch</div>
          <h1 className="text-gradient text-6xl md:text-8xl font-outfit font-bold mb-8 tracking-tight">Connect With <br/><span className="text-glow">Prajapati Classes</span></h1>
          <p className="text-muted text-xl max-w-2xl mx-auto leading-relaxed opacity-80">
            Have questions about our courses or admissions? Reach out to our team, and we'll help you find the right path for your academic success.
          </p>
        </motion.header>

        <div className="grid lg:grid-cols-5 gap-16 items-start">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="lg:col-span-2 space-y-10"
          >
            <motion.div variants={itemVariants} className="glass-card p-12 relative overflow-hidden group">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 blur-3xl rounded-full"></div>
              
              <div className="space-y-12 relative z-10">
                <div className="flex gap-8 items-center group/item hover:translate-x-2 transition-transform">
                  <div className="icon-glass flex-shrink-0 shadow-glow">
                    <MapPin className="text-primary" size={28} />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-slate-800 text-base uppercase tracking-widest mb-1">Head Office</h4>
                    <p className="text-sm text-muted opacity-90">Main Market Road, Near SBI Bank,<br/>Pipariya, MP 461775</p>
                  </div>
                </div>

                <div className="flex gap-8 items-center group/item hover:translate-x-2 transition-transform">
                  <div className="icon-glass secondary flex-shrink-0">
                    <Mail className="text-secondary" size={28} />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-slate-800 text-base uppercase tracking-widest mb-1">Email Support</h4>
                    <p className="text-sm text-muted opacity-90 font-mono">hukumsinghji1203@gmail.com</p>
                  </div>
                </div>

                <div className="flex gap-8 items-center group/item hover:translate-x-2 transition-transform">
                  <div className="icon-glass purple flex-shrink-0">
                    <Phone className="text-accent-purple" size={28} />
                  </div>
                  <div>
                    <h4 className="font-outfit font-bold text-slate-800 text-base uppercase tracking-widest mb-1">Call Us</h4>
                    <p className="text-sm text-muted opacity-90 font-mono">+91 91316 01222</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card p-12 border-glass relative bg-white">
               <h4 className="font-outfit font-bold mb-10 text-slate-800 uppercase tracking-[0.2em] text-sm text-center">Follow Our Socials</h4>
               <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: <Instagram size={22} />, label: 'Instagram', color: 'primary', link: 'https://instagram.com' },
                    { icon: <Youtube size={22} />, label: 'YouTube', color: 'secondary', link: 'https://youtube.com' },
                    { icon: <MessageCircle size={22} />, label: 'WhatsApp', color: 'accent-purple', link: 'https://wa.me/919131601222' },
                    { icon: <Send size={22} />, label: 'Telegram', color: 'primary', link: 'https://t.me' }
                  ].map((sns, i) => (
                    <a key={i} href={sns.link} target="_blank" rel="noreferrer" className="flex flex-col items-center justify-center gap-4 p-6 glass border-glass rounded-2xl hover:bg-white/5 transition-all group">
                       <span className={`text-${sns.color} transform group-hover:scale-125 transition-transform`}>{sns.icon}</span>
                       <span className="text-[10px] font-mono uppercase tracking-widest opacity-60">{sns.label}</span>
                    </a>
                  ))}
               </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-3"
          >
             <div className="glass-card p-16 h-full border-primary/20 shadow-2xl relative">
                <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/5 blur-[100px] rounded-full"></div>
                
                 <div className="mb-12">
                  <h3 className="text-4xl font-outfit font-bold text-slate-800 mb-2">Contact <span className="text-primary">Form</span></h3>
                  <p className="text-muted text-sm font-mono opacity-60">ID: PRJ-CONTACT-BETA-01</p>
                </div>

                <form className="space-y-10" onSubmit={handleSubmit}>
                   {status.error && (
                     <div className="bg-rose-500/10 border border-rose-500/50 text-rose-400 p-4 rounded-xl flex items-center gap-3 animate-fade">
                       <AlertCircle size={20} /> <span className="text-sm font-bold">{status.error}</span>
                     </div>
                   )}
                   {status.success && (
                     <div className="bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 p-4 rounded-xl flex items-center gap-3 animate-fade">
                       <CheckCircle size={20} /> <span className="text-sm font-bold">Your message has been securely transmitted.</span>
                     </div>
                   )}

                   <div className="grid md:grid-cols-2 gap-10">
                      <div className="form-group mb-0">
                         <label className="text-xs uppercase tracking-[0.2em] text-primary mb-4 block font-bold opacity-80">Full Name</label>
                         <input type="text" name="name" value={formData.name} onChange={handleChange} required className="form-control hover:border-primary/50 focus:border-primary focus:bg-white/5" placeholder="Your Full Name" />
                      </div>
                      <div className="form-group mb-0">
                         <label className="text-xs uppercase tracking-[0.2em] text-primary mb-4 block font-bold opacity-80">Email Address</label>
                         <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-control hover:border-primary/50 focus:border-primary focus:bg-white/5" placeholder="your@email.com" />
                      </div>
                   </div>
                   <div className="form-group mb-0">
                      <label className="text-xs uppercase tracking-[0.2em] text-primary mb-4 block font-bold opacity-80">Subject / Matter</label>
                      <input type="text" name="subject" value={formData.subject} onChange={handleChange} required className="form-control hover:border-primary/50 focus:border-primary focus:bg-white/5" placeholder="Enquiry regarding..." />
                   </div>
                   <div className="form-group">
                      <label className="text-xs uppercase tracking-[0.2em] text-primary mb-4 block font-bold opacity-80">Detailed Message</label>
                      <textarea name="content" value={formData.content} onChange={handleChange} required className="form-control hover:border-primary/50 focus:border-primary focus:bg-white/5 resize-none" rows="8" placeholder="Enter your query or message here..."></textarea>
                   </div>
                   <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" 
                    disabled={status.loading}
                    className="btn btn-primary w-full py-6 text-base uppercase tracking-[0.3em] font-mono font-bold shadow-glow group disabled:opacity-70"
                   >
                      {status.loading ? <Loader2 className="animate-spin mx-auto" /> : (
                        <>Send Message <Send size={22} className="ml-4 inline-block group-hover:translate-x-4 transition-transform" /></>
                      )}
                   </motion.button>
                </form>
             </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;
