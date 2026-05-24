import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogService } from '../services/api';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogService.getAll()
      .then(response => {
        setPosts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="container">Loading...</div>;

  return (
    <main className="container">
      <h1>Blog</h1>
      <div className="blog-list">
        {posts.map(post => (
          <article key={post._id} className="blog-card">
            <h2>{post.title}</h2>
            {post.excerpt && <p className="excerpt">{post.excerpt}</p>}
            <div className="blog-meta">
              <span className="date">{new Date(post.createdAt).toLocaleDateString()}</span>
              {post.category && <span className="category">{post.category}</span>}
            </div>
            <Link to={`/blog/${post._id}`} className="read-more">
              Read More →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Blog;
