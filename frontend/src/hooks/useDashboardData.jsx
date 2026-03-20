import { useState, useEffect } from 'react';
import api from '../utils/api';
import React from 'react';
import { MessageSquare, Shield } from 'lucide-react';

const useDashboardData = () => {
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    schedules: 0,
    pendingEnrollments: 0
  });
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [coursesRes, schedulesRes, enrollmentRes, feedbackRes] = await Promise.all([
        api.get('/courses'),
        api.get('/schedules'),
        api.get('/enrollment/requests'),
        api.get('/feedback')
      ]);

      const pendingRequests = enrollmentRes.data.filter(r => r.status === 'pending');
      
      setStats({
        courses: coursesRes.data.length,
        schedules: schedulesRes.data.length,
        pendingEnrollments: pendingRequests.length,
        students: 0 // Placeholder for future student count implementation
      });

      // Unified Logic for Pulse Feed Generation
      const feedbackFeed = feedbackRes.data.slice(0, 3).map(f => ({
        type: 'FEEDBACK',
        title: 'Student Sentiment',
        desc: `${f.student?.name || 'Student'}: "${f.subject}"`,
        time: new Date(f.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        icon: <MessageSquare />
      }));

      const enrollmentFeed = pendingRequests.slice(0, 2).map(r => ({
        type: 'WARNING',
        title: 'Pending Action',
        desc: `${r.student?.name} applied for ${r.course?.title}`,
        time: 'Active',
        icon: <Shield />
      }));

      setFeed([...enrollmentFeed, ...feedbackFeed]);
    } catch (err) {
      console.error('Dashboard Data Fetch Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { stats, feed, loading, error, refresh: fetchData };
};

export default useDashboardData;
