import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/posts/${id}`)
      .then((res) => setPost(res.data))
      .catch(() => setError('Post not found'));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    navigate('/');
  };

  if (error) return <div className="container error">{error}</div>;
  if (!post) return <div className="container">Loading...</div>;

  const isOwner = user && post.author && user._id === post.author._id;

  return (
    <div className="container">
      <h2>{post.title}</h2>
      <small>By {post.author?.name} — {new Date(post.createdAt).toLocaleString()}</small>
      <p style={{ whiteSpace: 'pre-wrap', marginTop: 20 }}>{post.content}</p>
      {isOwner && (
        <button className="btn" onClick={handleDelete} style={{ background: '#c0392b' }}>
          Delete Post
        </button>
      )}
    </div>
  );
}
