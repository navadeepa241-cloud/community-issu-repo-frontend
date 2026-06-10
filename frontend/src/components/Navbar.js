import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '14px 40px',
      background: 'white',
      color: '#333',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
    }}>
      <h3 style={{ color: '#667eea', margin: 0 }}>Community Issue Reporter</h3>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        {!token ? (
          <>
            <Link to="/" style={{ color: '#555', textDecoration: 'none', fontWeight: 500 }}>Login</Link>
            <Link to="/register" style={{ color: '#555', textDecoration: 'none', fontWeight: 500 }}>Register</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" style={{ color: '#555', textDecoration: 'none', fontWeight: 500 }}>Dashboard</Link>
            <button
              onClick={handleLogout}
              style={{
                padding: '8px 20px',
                background: '#e74c3c',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: 500
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
