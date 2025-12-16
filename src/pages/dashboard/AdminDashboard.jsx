import { Routes, Route, Navigate } from 'react-router-dom';
import AdminProfile from './admin/AdminProfile';
import AddScholarship from './admin/AddScholarship';
import ManageScholarships from './admin/ManageScholarships';
import ManageUsers from './admin/ManageUsers';
import Analytics from './admin/Analytics';
import EditScholarship from './admin/EditScholarship';

const AdminDashboard = () => {
  return (
    <Routes>
      <Route index element={<Navigate to="profile" replace />} />
      <Route path="profile" element={<AdminProfile />} />
      <Route path="add-scholarship" element={<AddScholarship />} />
      <Route path="manage-scholarships" element={<ManageScholarships />} />
      <Route path="edit-scholarship/:id" element={<EditScholarship />} />
      <Route path="manage-users" element={<ManageUsers />} />
      <Route path="analytics" element={<Analytics />} />
    </Routes>
  );
};

export default AdminDashboard;
