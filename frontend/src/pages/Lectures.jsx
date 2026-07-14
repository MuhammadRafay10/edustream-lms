import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Lectures() {
  const { subjectId } = useParams(); // URL se subject ki ID nikalne ke liye
  const navigate = useNavigate();
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // Mobile layout check
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const studentData = JSON.parse(localStorage.getItem('studentData'));
  const token = localStorage.getItem('studentToken');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchLectures = async () => {
      try {
        // Backend API se lectures fetch karna (Umeed hai aap ki backend API bani hogi)
        const response = await axios.get(`http://localhost:5000/api/lectures/${subjectId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setLectures(response.data.lectures || response.data);
        setLoading(false);
      } catch (err) {
        setError('Lectures load karne mein masla aaya.');
        setLoading(false);
      }
    };

    fetchLectures();
  }, [subjectId, token, navigate]);

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif, Arial", backgroundColor: '#f4f7fa', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* ─── NAVBAR ─── */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff', padding: isMobile ? '15px 20px' : '15px 50px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ backgroundColor: '#00b4d8', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', fontWeight: 'bold' }}>▶</div>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a365d' }}>EduStream <span style={{ color: '#00b4d8' }}>LMS</span></span>
        </div>
        <Link to="/dashboard" style={{ padding: '8px 16px', backgroundColor: '#00b4d8', color: 'white', textDecoration: 'none', borderRadius: '20px', fontWeight: 'bold', fontSize: '14px' }}>➔ Back to Dashboard</Link>
      </nav>

      {/* ─── MAIN CONTENT ─── */}
      <div style={{ flex: 1, width: '100%', maxWidth: '1000px', margin: '20px auto', padding: '0 15px', boxSizing: 'border-box' }}>
        <h2 style={{ color: '#1a365d', marginBottom: '20px' }}>Subject Lectures 📚</h2>

        {loading && <p style={{ textAlign: 'center', color: '#666' }}>Loading Lectures...</p>}
        {error && <p style={{ color: '#dc3545', textAlign: 'center' }}>{error}</p>}

        {!loading && lectures.length === 0 && (
          <p style={{ textAlign: 'center', color: '#718096', marginTop: '40px' }}>Is subject ke liye abhi tak koi lectures upload nahi kiye gaye. 🎥</p>
        )}

        {/* Lectures List Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
          {lectures.map((lecture) => (
            <div key={lecture._id} style={{ backgroundColor: '#ffffff', borderRadius: '12px', padding: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)', border: '1px solid #edf2f7' }}>
              
              {/* Video Placeholder or Iframe */}
              <div style={{ width: '100%', height: '180px', backgroundColor: '#000', borderRadius: '8px', marginBottom: '15px', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff' }}>
                {lecture.videoUrl ? (
                  <span style={{ fontSize: '14px' }}>🎥 Video Player Attached</span>
                ) : (
                  <span>No Video Link</span>
                )}
              </div>

              <h3 style={{ margin: '0 0 8px 0', color: '#1a365d', fontSize: '18px' }}>{lecture.title}</h3>
              <p style={{ margin: 0, color: '#4a5568', fontSize: '14px', lineHeight: '1.5' }}>{lecture.description}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default Lectures;