import { Routes, Route, Navigate } from 'react-router-dom';
import StudentProfile from './student/StudentProfile';
import MyApplications from './student/MyApplications';
import MyReviews from './student/MyReviews';

const StudentDashboard = () => {
  return (
    <Routes>
      <Route index element={<Navigate to="profile" replace />} />
      <Route path="profile" element={<StudentProfile />} />
      <Route path="applications" element={<MyApplications />} />
      <Route path="reviews" element={<MyReviews />} />
    </Routes>
  );
};

export default StudentDashboard;

