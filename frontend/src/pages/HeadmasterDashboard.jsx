import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './Admin/AdminLayout';
import CommandHub from './Admin/CommandHub';
import CourseManager from './Admin/CourseManager';
import NoteManager from './Admin/NoteManager';
import ScheduleManager from './Admin/ScheduleManager';
import TimetableManager from './Admin/TimetableManager';
import EnrollmentManager from './Admin/EnrollmentManager';
import FeedbackManager from './Admin/FeedbackManager';

const HeadmasterDashboard = () => {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<CommandHub />} />
        <Route path="courses" element={<CourseManager />} />
        <Route path="notes" element={<NoteManager />} />
        <Route path="schedule" element={<ScheduleManager />} />
        <Route path="timetable" element={<TimetableManager />} />
        <Route path="enrollments" element={<EnrollmentManager />} />
        <Route path="feedback" element={<FeedbackManager />} />
      </Route>
    </Routes>
  );
};

export default HeadmasterDashboard;
