import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import api from '../../../utils/axios';

const ModeratorProfile = () => {
  const { user, refreshUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    photoURL: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        photoURL: user.photoURL || '',
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await api.patch(`/users/${user._id}`, {
        name: formData.name,
        photoURL: formData.photoURL,
      });

      if (response.data.user) {
        await refreshUser();
        setMessage('Profile updated successfully!');
        setIsEditing(false);
      }
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Error updating profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Moderator Profile</h1>
        <Link to="/" className="btn btn-primary btn-sm sm:btn-md">
          Home
        </Link>
      </div>
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          {!isEditing ? (
            <>
              <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-4 mb-4">
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                  <div className="avatar">
                    <div className="w-20 sm:w-24 rounded-full">
                      <img
                        src={
                          user?.photoURL ||
                          'https://ui-avatars.com/api/?name=' + user?.name
                        }
                        alt={user?.name}
                      />
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="text-xl sm:text-2xl font-bold">{user?.name}</h2>
                    <p className="text-gray-600 text-sm sm:text-base">{user?.email}</p>
                    <p className="badge badge-secondary mt-2">{user?.role}</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn btn-primary btn-sm sm:btn-md"
                >
                  Edit Profile
                </button>
              </div>
            </>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Name</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Photo URL</span>
                </label>
                <input
                  type="url"
                  className="input input-bordered"
                  value={formData.photoURL}
                  onChange={(e) =>
                    setFormData({ ...formData, photoURL: e.target.value })
                  }
                  placeholder="https://example.com/photo.jpg"
                />
              </div>

              {message && (
                <div
                  className={`alert ${
                    message.includes('Error') ? 'alert-error' : 'alert-success'
                  }`}
                >
                  <span>{message}</span>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="loading loading-spinner"></span>
                  ) : (
                    'Save Changes'
                  )}
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setIsEditing(false);
                    setFormData({
                      name: user?.name || '',
                      photoURL: user?.photoURL || '',
                    });
                    setMessage('');
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModeratorProfile;

