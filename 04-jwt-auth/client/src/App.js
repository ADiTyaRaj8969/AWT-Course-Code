import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:4000/api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('login');
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!token) { setProfile(null); return; }
    axios
      .get(`${API}/profile`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => setProfile(res.data))
      .catch(() => { setProfile(null); setError('Session expired'); });
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const { data } = await axios.post(`${API}/${mode}`, { email, password });
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setEmail(''); setPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Request failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setProfile(null);
  };

  const styles = {
    container: { maxWidth: 400, margin: '60px auto', padding: 30, fontFamily: 'system-ui', border: '1px solid #ddd', borderRadius: 8 },
    input: { width: '100%', padding: 10, margin: '6px 0', boxSizing: 'border-box' },
    btn: { padding: '10px 20px', background: '#4a90e2', color: 'white', border: 'none', borderRadius: 4, cursor: 'pointer' },
    error: { color: 'crimson' },
  };

  if (token && profile) {
    return (
      <div style={styles.container}>
        <h2>Welcome</h2>
        <pre>{JSON.stringify(profile, null, 2)}</pre>
        <button style={styles.btn} onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
      {error && <p style={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input style={styles.input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input style={styles.input} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button style={styles.btn} type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
      </form>
      <p style={{ marginTop: 16 }}>
        <button
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          style={{ background: 'none', border: 'none', color: '#4a90e2', cursor: 'pointer', padding: 0 }}
        >
          {mode === 'login' ? 'Need an account? Register' : 'Have an account? Login'}
        </button>
      </p>
    </div>
  );
}
