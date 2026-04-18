import React from 'react';

const Navbar = ({ onViewChange, isDarkMode, toggleDarkMode}) => {
  return (

    <nav style={{
        ...styles.navbar,
      backgroundColor: isDarkMode ? '#1f1f1f' : '#ffffff',
      borderBottom: isDarkMode ? '1px solid #333' : '1px solid #eee',
    }}>

        <div style={{ ...styles.brand, color: isDarkMode ? '#fff' : '#007bff' }}>
        MyReactApp
      </div>

      


      
      <div style={styles.links}>
        <button 
          onClick={() => onViewChange('login')} 
          style={{ ...styles.linkBtn, color: isDarkMode ? '#bbb' : '#555' }}
        >
          Login
        </button>
        <button 
          onClick={() => onViewChange('signup')} 
          style={{ ...styles.linkBtn, color: isDarkMode ? '#bbb' : '#555' }}
        >
          Signup
        </button>
        {/* The Toggle Button */}
        <button 
          onClick={toggleDarkMode} 
          style={{
            ...styles.toggleBtn,
            backgroundColor: isDarkMode ? '#444' : '#f0f0f0',
            color: isDarkMode ? '#ffdb58' : '#555'
          }}
        >
            {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
        <button onClick={() => onViewChange('store')}>Shop</button>

       
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 2rem',
    height: '60px',
    backgroundColor: '#333',
    color: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
  },
  brand: {
    fontSize: '22px',
    fontWeight: 'bold',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  linkBtn: {
    background: 'none',
    border: 'none',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'color 0.2s',
  },
  toggleBtn: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
    marginLeft: '10px',
    transition: 'all 0.3s ease',
  },
  logo: { fontSize: '1.5rem' },
  links: { display: 'flex', gap: '15px' },
  navBtn: {
    background: 'none',
    border: '1px solid white',
    color: 'white',
    padding: '5px 15px',
    borderRadius: '4px',
    cursor: 'pointer',
  }
};

export default Navbar;