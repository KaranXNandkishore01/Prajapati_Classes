import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const Home = React.lazy(() => import('./pages/Home'));
const Login = React.lazy(() => import('./pages/Login'));
const HeadmasterDashboard = React.lazy(() => import('./pages/HeadmasterDashboard'));
const StudentDashboard = React.lazy(() => import('./pages/StudentDashboard'));
const Courses = React.lazy(() => import('./pages/Courses'));
const Notes = React.lazy(() => import('./pages/Notes'));
const AboutUs = React.lazy(() => import('./pages/AboutUs'));
const ContactUs = React.lazy(() => import('./pages/ContactUs'));

const SuspenseLoader = () => (
  <div className="flex h-screen w-full items-center justify-center bg-[#0a0f1d] aurora-bg fixed inset-0 z-50">
    <div className="flex flex-col items-center gap-6 glass-card p-10 rounded-[3rem] border border-white/5 border-t-white/10 shadow-2xl">
      <div className="icon-bg-glow p-4 glass rounded-full ring-2 ring-primary/20">
        <Loader2 size={32} className="animate-spin text-primary" />
      </div>
      <p className="text-white/60 font-outfit uppercase tracking-[0.3em] text-[10px] font-black animate-pulse">Stabilizing Uplink...</p>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Suspense fallback={<SuspenseLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/headmaster/*" element={<HeadmasterDashboard />} />
            <Route path="/student/*" element={<StudentDashboard />} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  );
}

export default App;
