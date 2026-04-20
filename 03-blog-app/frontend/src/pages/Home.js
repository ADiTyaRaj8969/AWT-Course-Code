import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/posts')
      .then((res) => setPosts(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h2>All Posts</h2>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map((p) => (
        <div className="post-card" key={p._id}>
          <h3><Link to={`/posts/${p._id}`}>{p.title}</Link></h3>
          <p>{p.content.slice(0, 150)}{p.content.length > 150 && '...'}</p>
          <small>By {p.author?.name || 'Unknown'} — {new Date(p.createdAt).toLocaleDateString()}</small>
        </div>
      ))}
    </div>
  );
}
