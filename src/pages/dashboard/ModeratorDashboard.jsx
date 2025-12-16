import { Routes, Route, Navigate } from 'react-router-dom';
import ModeratorProfile from './moderator/ModeratorProfile';
import ManageApplications from './moderator/ManageApplications';
import AllReviews from './moderator/AllReviews';

const ModeratorDashboard = () => {
  return (
    <Routes>
      <Route index element={<Navigate to="profile" replace />} />
      <Route path="profile" element={<ModeratorProfile />} />
      <Route path="applications" element={<ManageApplications />} />
      <Route path="reviews" element={<AllReviews />} />
    </Routes>
  );
};

export default ModeratorDashboard;

