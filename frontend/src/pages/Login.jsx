import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', formData);
      setMessage('Login successful! 🔑');
      localStorage.setItem('studentToken', response.data.token);
      localStorage.setItem('studentData', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login mein koi masla aaya.');
    }
  };

  return (
    <div style={{ 
      backgroundImage: `url('https://media.istockphoto.com/id/1338737959/photo/little-kids-schoolchildren-pupils-students-running-hurrying-to-the-school-building-for.jpg?s=612x612&w=0&k=20&c=u2eZV7PY4TTGKvxRBRkhiaDoFFEFPKeOlCsYARCqFSI=')`,
      backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh', width: '100%', display: 'flex', flexDirection: 'column'
    }}>

      {/* ─── NAVBAR WITH ICON ─── */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.95)', padding: isMobile ? '15px 20px' : '15px 50px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        {/* Dashboard jaisa accurate icon aur brand text */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ backgroundColor: '#00b4d8', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', fontSize: '12px', fontWeight: 'bold' }}>▶</div>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a365d', fontFamily: "'Poppins', sans-serif" }}>EduStream <span style={{ color: '#00b4d8' }}>LMS</span></span>
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/login" style={{ textDecoration: 'none', color: '#00b4d8', fontWeight: 'bold', borderBottom: '2px solid #00b4d8', paddingBottom: '2px' }}>Login</Link>
          <Link to="/register" style={{ textDecoration: 'none', color: '#4a5568', fontWeight: '600' }}>Register</Link>
        </div>
      </nav>

      {/* FORM */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
        <div style={{ maxWidth: '400px', width: '100%', padding: '25px', borderRadius: '12px', backgroundColor: 'rgba(255, 255, 255, 0.95)', boxShadow: '0px 8px 20px rgba(0,0,0,0.3)', boxSizing: 'border-box' }}>
          <h2 style={{ textAlign: 'center', marginTop: 0, color: '#333' }}>Student Login 🔑</h2>
          {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ fontWeight: 'bold', color: '#555' }}>Email Address:</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginTop: '5px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ fontWeight: 'bold', color: '#555' }}>Password:</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} required style={{ width: '100%', padding: '10px', marginTop: '5px', boxSizing: 'border-box', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
            <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#28A745', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;