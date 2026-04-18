import React, { useState } from 'react';

const Signup = ({ onSignupSuccess, isDarkMode }) => {
  // 1. State Management
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  // 2. Event Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    if (onSignupSuccess) {
      onSignupSuccess(formData);
    }
  };

  // 3. Dynamic Theme Variables (Defined before the return)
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
      <form style={{ ...styles.form, ...themeForm }} onSubmit={handleSubmit}>
        <h2 style={styles.title}>Sign Up</h2>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            style={{ ...styles.input, ...themeInput }}
            placeholder="Enter username"
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ ...styles.input, ...themeInput }}
            placeholder="Enter email"
            required
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{ ...styles.input, ...themeInput }}
            placeholder="Enter password"
            required
          />
        </div>

        <button 
          type="submit" 
          style={{ ...styles.button, backgroundColor: '#4CAF50' }}
        >
          Create Account
        </button>

        <p style={styles.footer}>
          By signing up, you agree to our Terms & Conditions.
        </p>
      </form>
    </div>
  );
};

// 4. Static Styles
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh',
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
  },
  form: {
    padding: '40px',
    borderRadius: '8px',
    width: '100%',
    maxWidth: '360px',
    transition: 'all 0.3s ease',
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
    transition: 'all 0.3s ease',
  },
  button: {
    width: '100%',
    padding: '12px',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '16px',
    marginTop: '10px',
    cursor: 'pointer'
  },
  footer: {
    fontSize: '12px',
    textAlign: 'center',
    marginTop: '15px',
    opacity: 0.7
  }
};

export default Signup;