import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { blogService } from '../services/api';

const BlogPost = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogService.getOne(id)
      .then(response => {
        setPost(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container">Loading...</div>;
  if (!post) return <div className="container">Post not found</div>;

  return (
    <main className="container">
      <article className="blog-post">
        <h1>{post.title}</h1>
        <div className="blog-meta">
          <span className="date">{new Date(post.createdAt).toLocaleDateString()}</span>
          {post.category && <span className="category">{post.category}</span>}
          {post.author && <span className="author">By {post.author.firstName} {post.author.lastName}</span>}
        </div>
        <div className="blog-content">
          {post.content}
        </div>
        {post.tags && (
          <div className="tags">
            {post.tags.map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        )}
      </article>
    </main>
  );
};

export default BlogPost;
