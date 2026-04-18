import React, { useState } from 'react';

// 1. Receive isDarkMode from App.jsx
const Login = ({ onLoginSuccess, isDarkMode }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password.length < 6) {
      setError("Password too short!");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Sending the email prefix as a name for the Welcome banner
      onLoginSuccess(formData.email.split('@')[0]);
    }, 1000);
  };

  // Helper variables for clean code
  const themeForm = {
    backgroundColor: isDarkMode ? '#2d2d2d' : '#fff',
    color: isDarkMode ? '#f4f4f4' : '#333',
    boxShadow: isDarkMode ? '0 4px 15px rgba(0,0,0,0.5)' : '0 4px 10px rgba(0,0,0,0.1)'
  };

  const themeInput = {
    backgroundColor: isDarkMode ? '#3d3d3d' : '#fff',
    color: isDarkMode ? '#fff' : '#333',
    borderColor: isDarkMode ? '#555' : '#ddd'
  };

  return (
    <div style={styles.container}>
      {/* 2. Apply theme to the form */}
      <form style={{ ...styles.form, ...themeForm }} onSubmit={handleSubmit}>
        <h2 style={{ ...styles.title, color: themeForm.color }}>Welcome Back</h2>
        
        {error && <p style={{ color: '#ff6b6b', fontSize: '12px' }}>{error}</p>}

        <div style={styles.inputGroup}>
          <label style={{ ...styles.label, color: isDarkMode ? '#bbb' : '#666' }}>Email</label>
          <input 
            name="email"
            type="email" 
            placeholder="Enter your email" 
            style={{ ...styles.input, ...themeInput }}
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={{ ...styles.label, color: isDarkMode ? '#bbb' : '#666' }}>Password</label>
          <input 
            name="password"
            type="password" 
            placeholder="Enter your password" 
            style={{ ...styles.input, ...themeInput }}
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button 
          type="submit" 
          style={{ ...styles.button, opacity: loading ? 0.7 : 1 }} 
          disabled={loading}
        >
          {loading ? "Verifying..." : "Login"}
        </button>
        
        <p style={{ ...styles.footer, color: isDarkMode ? '#888' : '#888' }}>
          Don't have an account? <a href="#signup" style={{ color: '#007bff' }}>Sign Up</a>
        </p>
      </form>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // Removed background color here because App.jsx handles the full-page color
    height: '80vh', 
    fontFamily: 'Arial, sans-serif',
  },
  form: {
    padding: '40px',
    borderRadius: '8px',
    width: '320px',
    transition: 'all 0.3s ease', // Smooth color swapping
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  inputGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontSize: '14px',
  },
  input: {
    width: '100%',
    padding: '10px',
    boxSizing: 'border-box',
    borderRadius: '4px',
    border: '1px solid',
    fontSize: '16px',
    outline: 'none',
  },
  button: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    marginTop: '10px',
  },
  footer: {
    fontSize: '12px',
    textAlign: 'center',
    marginTop: '15px',
  }
};

export default Login;