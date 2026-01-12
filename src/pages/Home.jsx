import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/axios';

const Home = () => {
  const [topScholarships, setTopScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/scholarships/top')
      .then(res => setTopScholarships(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="hero h-[600px] bg-gradient-to-r from-blue-500 to-indigo-600"
        style={{
          backgroundImage:
            'url("https://www.theodysseyonline.com/media-library/image.jpg?id=16350435&width=980")',
        }}
      >
        <div className="hero-content text-center text-white">
          <div className="max-w-lg">
            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl font-extrabold mb-5"
            >
              Find Your Perfect Scholarship
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg mb-6"
            >
              Unlock global scholarship opportunities and start your academic
              journey today.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                to="/scholarships"
                className="btn btn-lg btn-primary px-8 py-3 text-xl transition-transform transform hover:scale-105"
              >
                Explore Scholarships
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Top Scholarships */}
      <section className="py-16 px-4 bg-base-200">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center text-base-content mb-12">
            Top Scholarships
          </h2>
          {loading ? (
            <div className="flex justify-center">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {topScholarships.map((scholarship, index) => (
                <motion.div
                  key={scholarship._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="card bg-base-100 shadow-lg rounded-lg overflow-hidden transition-transform transform hover:scale-105">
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
                    <div className="card-body p-6">
                      <h2 className="text-xl font-semibold text-base-content">
                        {scholarship.scholarshipName}
                      </h2>
                      <p className="text-sm text-base-content/70">
                        {scholarship.universityName}
                      </p>
                      <p className="text-xs text-base-content/50">
                        {scholarship.universityCity},{' '}
                        {scholarship.universityCountry}
                      </p>
                      <div className="card-actions justify-end mt-4">
                        <Link
                          to={`/scholarships/${scholarship._id}`}
                          className="btn btn-primary btn-sm"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-4 bg-base-200">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center text-base-content mb-12">
            Success Stories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="card bg-base-100 shadow-lg rounded-lg overflow-hidden"
              >
                <div className="card-body p-6">
                  <p className="italic text-base-content/70 text-justify">
                    "ScholarStream helped me find the perfect scholarship for my
                    Master's degree. The application process was smooth and I
                    got accepted!"
                  </p>
                  <div className="flex items-center  mt-6">
                    <div className="avatar">
                      <div className="bg-blue-300 text-white rounded-full w-12 h-12 flex items-center justify-center">
                        <span>Photo{i}</span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="font-semibold text-base-content">
                        Student {i}
                      </p>
                      <p className="text-sm text-base-content/60">
                        Masters Student
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-base-100">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl font-semibold text-center text-base-content mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'How do I apply for a scholarship?',
                a: 'Browse scholarships, click on one you like, and click Apply. You will be redirected to the payment page.',
              },
              {
                q: 'What payment methods are accepted?',
                a: 'We accept all major credit cards through Stripe.',
              },
              {
                q: 'Can I apply for multiple scholarships?',
                a: 'Yes, you can apply for as many scholarships as you want.',
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="collapse collapse-plus bg-base-200 rounded-lg"
              >
                <input type="radio" name="faq-accordion" className="peer" />
                <div className="collapse-title text-xl font-medium text-base-content peer-checked:bg-primary/20">
                  {faq.q}
                </div>
                <div className="collapse-content bg-base-100 p-4 rounded-b-lg">
                  <p className="text-base-content/70">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
