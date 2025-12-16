import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../../../utils/axios';

const EditScholarship = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    scholarshipName: '',
    universityName: '',
    universityImage: '',
    universityCountry: '',
    universityCity: '',
    universityWorldRank: '',
    subjectCategory: '',
    scholarshipCategory: 'Full fund',
    degree: 'Bachelor',
    tuitionFees: '',
    applicationFees: '',
    serviceCharge: '',
    applicationDeadline: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchScholarship = async () => {
      try {
        const res = await api.get(`/scholarships/${id}`);
        const s = res.data.scholarship || res.data;
        setFormData({
          scholarshipName: s.scholarshipName || '',
          universityName: s.universityName || '',
          universityImage: s.universityImage || '',
          universityCountry: s.universityCountry || '',
          universityCity: s.universityCity || '',
          universityWorldRank: s.universityWorldRank || '',
          subjectCategory: s.subjectCategory || '',
          scholarshipCategory: s.scholarshipCategory || 'Full fund',
          degree: s.degree || 'Bachelor',
          tuitionFees: s.tuitionFees || '',
          applicationFees: s.applicationFees || '',
          serviceCharge: s.serviceCharge || '',
          applicationDeadline: s.applicationDeadline
            ? new Date(s.applicationDeadline).toISOString().slice(0, 10)
            : '',
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Error loading scholarship');
      } finally {
        setLoading(false);
      }
    };

    fetchScholarship();
  }, [id]);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      const data = {
        ...formData,
        universityWorldRank: parseInt(formData.universityWorldRank) || 0,
        tuitionFees: parseFloat(formData.tuitionFees) || 0,
        applicationFees: parseFloat(formData.applicationFees) || 0,
        serviceCharge: parseFloat(formData.serviceCharge) || 0,
        applicationDeadline: new Date(formData.applicationDeadline),
      };

      await api.put(`/scholarships/${id}`, data);
      navigate('/dashboard/admin/manage-scholarships');
    } catch (err) {
      setError(err.response?.data?.message || 'Error updating scholarship');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Edit Scholarship</h1>
        <Link to="/" className="btn btn-primary btn-sm sm:btn-md">
          Home
        </Link>
      </div>
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          {error && (
            <div className="alert alert-error">
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Scholarship Name *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.scholarshipName}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      scholarshipName: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">University Name *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.universityName}
                  onChange={e =>
                    setFormData({ ...formData, universityName: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">University Image URL</span>
                </label>
                <input
                  type="url"
                  className="input input-bordered"
                  value={formData.universityImage}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      universityImage: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Country *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.universityCountry}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      universityCountry: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">City *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.universityCity}
                  onChange={e =>
                    setFormData({ ...formData, universityCity: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">World Rank</span>
                </label>
                <input
                  type="number"
                  className="input input-bordered"
                  value={formData.universityWorldRank}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      universityWorldRank: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Subject Category *</span>
                </label>
                <input
                  type="text"
                  className="input input-bordered"
                  value={formData.subjectCategory}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      subjectCategory: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Scholarship Category *</span>
                </label>
                <select
                  className="select select-bordered"
                  value={formData.scholarshipCategory}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      scholarshipCategory: e.target.value,
                    })
                  }
                  required
                >
                  <option value="Full fund">Full fund</option>
                  <option value="Partial">Partial</option>
                  <option value="Self-fund">Self-fund</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Degree *</span>
                </label>
                <select
                  className="select select-bordered"
                  value={formData.degree}
                  onChange={e =>
                    setFormData({ ...formData, degree: e.target.value })
                  }
                  required
                >
                  <option value="Diploma">Diploma</option>
                  <option value="Bachelor">Bachelor</option>
                  <option value="Masters">Masters</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Tuition Fees</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="input input-bordered"
                  value={formData.tuitionFees}
                  onChange={e =>
                    setFormData({ ...formData, tuitionFees: e.target.value })
                  }
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Application Fees *</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="input input-bordered"
                  value={formData.applicationFees}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      applicationFees: e.target.value,
                    })
                  }
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Service Charge *</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  className="input input-bordered"
                  value={formData.serviceCharge}
                  onChange={e =>
                    setFormData({ ...formData, serviceCharge: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Application Deadline *</span>
                </label>
                <input
                  type="date"
                  className="input input-bordered"
                  value={formData.applicationDeadline}
                  onChange={e =>
                    setFormData({
                      ...formData,
                      applicationDeadline: e.target.value,
                    })
                  }
                  required
                />
              </div>
            </div>

            <div className="form-control mt-6">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                {saving ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  'Update Scholarship'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditScholarship;
