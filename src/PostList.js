import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/posts')
      .then(response => {
        setPosts(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch posts');
        setLoading(false);
        console.error('Error:', err);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>Blog Posts</h2>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <p>Status: {post.status}</p>
            <p>Categories: {post.categories?.map(cat => cat.name).join(', ') || 'None'}</p>
            {post.featured_image_url && (
              <img src={post.featured_image_url} alt={post.title} style={{ maxWidth: '200px' }} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostList;