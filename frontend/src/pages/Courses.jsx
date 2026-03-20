import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import BackgroundCanvas from '../components/BackgroundCanvas';
import SEO from '../components/SEO';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Star, Clock, ArrowRight, CheckCircle, Award, Loader2 } from 'lucide-react';
import logo from '../assets/PCLogo.png';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const Courses = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [enrollmentRequests, setEnrollmentRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [enrolling, setEnrolling] = useState(null);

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
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.23, 1, 0.32, 1]
      }
    }
  };

  useEffect(() => {
    fetchCourses();
    if (user) {
      fetchEnrollmentStatus();
    }
  }, [user]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/courses');
      setCourses(data);
    } catch (err) {
      console.error('Error fetching courses:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEnrollmentStatus = async () => {
    try {
      const { data } = await api.get(`/auth/enrollment-status/${user.id}`);
      setEnrollmentRequests(data);
    } catch (err) {
      console.error('Error fetching enrollment status:', err);
    }
  };

  const handleEnroll = async (courseId) => {
    if (!user) {
      alert('Please login to enroll in a course.');
      navigate('/login');
      return;
    }
    
    setEnrolling(courseId);
    try {
      await api.post(`/auth/enroll/${courseId}`, { userId: user.id });
      alert('Enrollment request sent successfully! Please wait for admin approval.');
      fetchEnrollmentStatus();
    } catch (err) {
      alert(err.response?.data?.message || 'Enrollment request failed. Please try again.');
    } finally {
      setEnrolling(null);
    }
  };

  return (
    <div className="courses-wrapper min-h-screen">
      <SEO 
        title="Courses" 
        description="Explore our specialized coaching courses in Mathematics, Physics, and Sciences. Targeted education for board and competitive exam success."
      />
      <BackgroundCanvas />
      <Navbar />
      
      <main className="container pt-48 pb-20">
        <header className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center mb-16"
          >
            <img src={logo} alt="Logo" className="w-24 h-24 mb-6 logo-glow" style={{ borderRadius: '2px' }} />
            <h1 className="text-gradient text-5xl md-text-7xl font-outfit font-bold mb-4">Our <span className="text-glow">Courses</span></h1>
            <p className="text-muted text-lg max-w-2xl text-center">Comprehensive curriculum designed for excellence in board and competitive exams.</p>
          </motion.div>
        </header>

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
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 gap-10 mb-32"
            >
              {courses.length > 0 ? courses.map((course) => {
                const isEnrolled = user?.enrolledCourses?.some(ec => ec === course._id || ec._id === course._id);
                const request = enrollmentRequests.find(r => r.course === course._id);
                
                return (
                  <motion.div 
                    key={course._id} 
                    variants={itemVariants}
                    className="glass-card course-card hover-scale p-10 border border-white/10 hover:border-primary/30 hover:shadow-[0_0_40px_rgba(var(--primary-rgb),0.15)] group relative overflow-hidden"
                  >
                    
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <div className="badge badge-secondary mb-3 text-xs uppercase tracking-widest">{course.category}</div>
                        <h3 className="text-3xl font-outfit font-bold text-white">{course.title}</h3>
                      </div>
                      <div className="icon-bg p-4 bg-primary/10 text-primary rounded-2xl">
                        <BookOpen size={26} />
                      </div>
                    </div>
                    
                    <p className="text-slate-500 mb-8 line-clamp-3">{course.description}</p>

                    <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                         <div className="flex items-center gap-1"><Clock size={12}/> {course.duration}</div>
                      </div>
                      
                      {isEnrolled ? (
                        <span className="flex items-center gap-2 px-6 py-2 bg-emerald-50 text-emerald-600 rounded-full font-bold text-xs border border-emerald-100">
                          <CheckCircle size={14} /> Enrolled
                        </span>
                      ) : request && request.status === 'pending' ? (
                        <span className="flex items-center gap-2 px-6 py-2 bg-amber-50 text-amber-600 rounded-full font-bold text-xs border border-amber-100">
                          <Clock size={14} /> Pending Approval
                        </span>
                      ) : request && request.status === 'rejected' ? (
                        <button 
                          onClick={() => handleEnroll(course._id)}
                          className="btn btn-outline py-3 px-8 text-xs border-red-500 text-red-500"
                        >
                          Rejected - Try Again?
                        </button>
                      ) : (
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEnroll(course._id)}
                          disabled={enrolling === course._id}
                          className="btn btn-primary py-3 px-8 text-xs flex items-center gap-2"
                        >
                          {enrolling === course._id ? 'Enrolling...' : 'Enroll Now'}
                        </motion.button>
                      )}
                    </div>
                  </motion.div>
                );
              }) : (
                <div className="col-span-full py-20 text-center glass-card border border-dashed border-white/10 rounded-[3rem] bg-white/5">
                  <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-500">
                    <BookOpen size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Registry Empty</h3>
                  <p className="text-slate-400 max-w-md mx-auto">Our academic curriculum is currently being updated. Please check back shortly for new program enrollments.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass-card p-16 relative overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <div className="text-center relative z-10">
            <Award className="text-secondary mx-auto mb-8" size={72} />
            <h2 className="text-4xl font-outfit font-bold mb-6 text-white">Built for Success</h2>
            <p className="text-muted max-w-3xl mx-auto mb-12 line-height-relaxed">We provide a supportive environment for deep learning. Guided personally by Mr. Hukum Singh Prajapati, our students consistently achieve top marks in board and competitive exams.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { label: 'Academic Experience', val: '15+ Years' },
                { label: 'Conceptual Mastery', val: '100% Focus' },
                { label: 'Student Impact', val: '500+ Lives' }
              ].map((stat, i) => (
                <div key={i} className="glass-card p-6 border border-white/10 bg-white/5 hover:bg-white/10 transition-all cursor-default">
                  <div className="text-3xl font-bold font-outfit text-primary mb-2">{stat.val}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{stat.label}</div>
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

export default Courses;
