import React from 'react';

const samplePosts = [
  {
    id: 1,
    title: 'Welcome to ScholarStream',
    excerpt:
      'An introduction to the platform and how it helps students find scholarships.',
  },
  {
    id: 2,
    title: 'Tips for a Strong Application',
    excerpt:
      'Best practices and advice to improve your scholarship applications.',
  },
];

const Blog = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Blog</h1>

      <p className="mb-6 text-base-content/70">Latest posts and news.</p>

      <div className="space-y-4">
        {samplePosts.map(post => (
          <article
            key={post.id}
            className="p-4 rounded-lg border border-base-200 hover:shadow"
          >
            <h2 className="text-xl font-semibold">{post.title}</h2>
            <p className="text-sm text-base-content/70 mt-2">{post.excerpt}</p>
            <div className="mt-3">
              <button className="btn btn-ghost btn-sm">Read more</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
