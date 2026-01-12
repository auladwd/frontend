import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/axios';

const AllScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    country: '',
    subjectCategory: '',
    scholarshipCategory: '',
    sortBy: 'postDate',
    sortOrder: 'desc',
    page: 1,
  });
  const [totalPages, setTotalPages] = useState(1);
  const [countries, setCountries] = useState([]);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    fetchScholarships();
    fetchFilters();
  }, [filters]);

  const fetchScholarships = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.keys(filters).forEach(key => {
        if (filters[key]) params.append(key, filters[key]);
      });

      const res = await api.get(`/scholarships?${params}`);
      setScholarships(res.data.scholarships);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFilters = async () => {
    try {
      const res = await api.get('/scholarships');
      const all = res.data.scholarships || [];
      const uniqueCountries = [...new Set(all.map(s => s.universityCountry))];
      const uniqueSubjects = [...new Set(all.map(s => s.subjectCategory))];
      setCountries(uniqueCountries);
      setSubjects(uniqueSubjects);
    } catch (error) {
      console.error(error);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value, page: 1 });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">All Scholarships</h1>

      {/* Filters */}
      <div className="bg-base-200 p-6 rounded-lg mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search..."
            className="input input-bordered w-full"
            value={filters.search}
            onChange={e => handleFilterChange('search', e.target.value)}
          />
          <select
            className="select select-bordered w-full"
            value={filters.country}
            onChange={e => handleFilterChange('country', e.target.value)}
          >
            <option value="">All Countries</option>
            {countries.map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            className="select select-bordered w-full"
            value={filters.subjectCategory}
            onChange={e =>
              handleFilterChange('subjectCategory', e.target.value)
            }
          >
            <option value="">All Subjects</option>
            {subjects.map(s => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select
            className="select select-bordered w-full"
            value={filters.scholarshipCategory}
            onChange={e =>
              handleFilterChange('scholarshipCategory', e.target.value)
            }
          >
            <option value="">All Categories</option>
            <option value="Full fund">Full fund</option>
            <option value="Partial">Partial</option>
            <option value="Self-fund">Self-fund</option>
          </select>
        </div>
        <div className="mt-4 flex gap-4">
          <select
            className="select select-bordered"
            value={filters.sortBy}
            onChange={e => handleFilterChange('sortBy', e.target.value)}
          >
            <option value="postDate">Sort by Date</option>
            <option value="applicationFees">Sort by Fees</option>
          </select>
          <select
            className="select select-bordered"
            value={filters.sortOrder}
            onChange={e => handleFilterChange('sortOrder', e.target.value)}
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>

      {/* Scholarships Grid */}
      {loading ? (
        <div className="flex justify-center">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      ) : scholarships.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl">No scholarships found</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {scholarships.map(scholarship => (
              <div key={scholarship._id} className="card bg-base-100 shadow-xl">
                <figure>
                  <img
                    src={
                      scholarship.universityImage ||
                      'https://via.placeholder.com/400'
                    }
                    alt={scholarship.universityName}
                    className="h-48 w-full object-cover"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{scholarship.scholarshipName}</h2>
                  <p>{scholarship.universityName}</p>
                  <p className="text-sm text-gray-500">
                    {scholarship.universityCity},{' '}
                    {scholarship.universityCountry}
                  </p>
                  <p className="text-sm">
                    <span className="badge badge-primary">
                      {scholarship.degree}
                    </span>
                    <span className="badge badge-secondary ml-2">
                      {scholarship.scholarshipCategory}
                    </span>
                  </p>
                  <p className="font-semibold">
                    Application Fee: ${scholarship.applicationFees}
                  </p>
                  <div className="card-actions justify-end">
                    <Link
                      to={`/scholarships/${scholarship._id}`}
                      className="btn btn-primary btn-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2">
            <button
              className="btn btn-sm"
              disabled={filters.page === 1}
              onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
            >
              Previous
            </button>
            <span className="flex items-center px-4">
              Page {filters.page} of {totalPages}
            </span>
            <button
              className="btn btn-sm"
              disabled={filters.page >= totalPages}
              onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AllScholarships;
