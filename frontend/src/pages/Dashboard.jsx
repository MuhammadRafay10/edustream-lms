import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const navigate = useNavigate();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Responsive State
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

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

    const fetchSubjects = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/subjects/${studentData?.classCategory}`);
        const dataReceived = response.data.subjects || response.data;
        if (Array.isArray(dataReceived)) setSubjects(dataReceived);
        setLoading(false);
      } catch (err) {
        setError('Subjects load karne mein masla aaya.');
        setLoading(false);
      }
    };

    if (studentData?.classCategory) fetchSubjects();
  }, [token, navigate]);

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif, Arial", backgroundColor: '#f4f7fa', minHeight: '100vh', display: 'flex', flexDirection: 'column', margin: 0, padding: 0 }}>
      
      {/* ─── RESPONSIVE NAVBAR ─── */}
      <nav style={{ 
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between', 
        alignItems: 'center', 
        backgroundColor: '#ffffff', 
        padding: isMobile ? '15px 20px' : '15px 50px', 
        gap: isMobile ? '15px' : '0px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ backgroundColor: '#00b4d8', width: '28px', height: '28px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', fontWeight: 'bold' }}>▶</div>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#1a365d' }}>EduStream <span style={{ color: '#00b4d8' }}>LMS</span></span>
        </div>

        {/* Faltu links yahan se mita diye hain, sirf Classes reh gaya hai */}
        <div style={{ display: 'flex', gap: isMobile ? '15px' : '30px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/dashboard" style={{ color: '#1a365d', fontWeight: 'bold', textDecoration: 'none' }}>Classes</Link>
        </div>

        <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '15px', width: isMobile ? '100%' : 'auto' }}>
          <span style={{ color: '#4a5568', fontSize: '14px', textAlign: 'center' }}>Hi, <strong>{studentData?.name || 'Student'}</strong></span>
          <button onClick={() => { localStorage.clear(); navigate('/login'); }} style={{ padding: '8px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '25px', fontWeight: '600', cursor: 'pointer', width: isMobile ? '100%' : 'auto' }}>Logout 🚪</button>
        </div>
      </nav>

      {/* ─── MAIN CONTENT ─── */}
      <div style={{ flex: 1, width: '100%', maxWidth: '1000px', margin: '20px auto', padding: '0 15px', boxSizing: 'border-box' }}>
        {loading && <p style={{ textAlign: 'center', color: '#666' }}>Loading...</p>}
        {error && <p style={{ color: '#dc3545', textAlign: 'center' }}>{error}</p>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {subjects.map((subject) => (
            <div key={subject._id} style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', backgroundColor: '#ffffff', padding: '15px 20px', borderRadius: '12px', border: '1px solid #edf2f7', gap: '15px' }}>
              <div>
                <h3 style={{ margin: 0, color: '#1a365d', fontSize: '16px' }}>{subject.subjectName || subject.name}</h3>
                {(subject.subjectCode || subject.code) && <span style={{ color: '#a0aec0', fontSize: '12px' }}>[{subject.subjectCode || subject.code}]</span>}
              </div>
              <button 
                onClick={() => navigate(`/subject/${subject._id}/lectures`)} 
                style={{ backgroundColor: '#e0f7fa', color: '#00b4d8', border: 'none', padding: '8px 16px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer', width: isMobile ? '100%' : 'auto' }}
              >
                View Lectures ➔
              </button>
            </div>
          ))}
        </div>
      </div>

    {/* ─── RESPONSIVE FOOTER ─── */}
      <footer style={{ backgroundColor: '#0b132b', color: '#ffffff', padding: '30px 20px 15px 20px', marginTop: '40px' }}>
        <div style={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          gap: '30px', 
          maxWidth: '1000px', 
          margin: '0 auto', 
          borderBottom: '1px solid rgba(255,255,255,0.1)', 
          paddingBottom: '20px' 
        }}>
          {/* Logo Section */}
          <div>
            <span style={{ fontSize: '18px', fontWeight: 'bold' }}>EduStream LMS</span>
            <p style={{ color: '#a0aec0', fontSize: '13px', margin: '5px 0 0 0' }}>Learn anytime, anywhere.</p>
          </div>
          
          {/* Quick Links Section (Now centered in the middle) */}
          <div>
            <h4 style={{ color: '#00b4d8', margin: '0 0 10px 0', fontSize: '14px' }}>QUICK LINKS</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
              <Link to="/dashboard" style={{ color: '#a0aec0', textDecoration: 'none' }}>Home</Link>
              <Link to="/dashboard" style={{ color: '#a0aec0', textDecoration: 'none' }}>Classes</Link>
            </div>
          </div>

          {/* Email Contact Section */}
          <div>
            <h4 style={{ color: '#00b4d8', margin: '0 0 10px 0', fontSize: '14px' }}>CONTACT US</h4>
            <p style={{ margin: 0, fontSize: '13px' }}>
              <a href="mailto:ConEdustream@gmail.com" style={{ color: '#a0aec0', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = '#00b4d8'} onMouseOut={(e) => e.target.style.color = '#a0aec0'}>
                 Edustream@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div style={{ textAlign: 'center', color: '#718096', fontSize: '11px', marginTop: '15px' }}>© 2026 EduStream LMS.</div>
      </footer>

    </div>
  );
}

export default Dashboard;