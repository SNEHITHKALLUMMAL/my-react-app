import React, { useState, useEffect } from 'react';
import Login from './Login';
import Signup from './Signup';

const StateBasics = () => {
  // State to toggle between 'login' and 'signup' view
  const [view, setView] = useState('login');

  // useEffect to track which page the user is looking at
  useEffect(() => {
    document.title = `My App - ${view.toUpperCase()}`;
    console.log(`Switched to ${view} view`);
  }, [view]);

  return (
    <div style={containerStyle}>
      <div style={navStyle}>
        <button 
          onClick={() => setView('login')} 
          style={view === 'login' ? activeTab : tab}
        >
          Login
        </button>
        <button 
          onClick={() => setView('signup')} 
          style={view === 'signup' ? activeTab : tab}
        >
          Signup
        </button>
      </div>

      {/* Conditional Rendering based on state */}
      <div style={contentStyle}>
        {view === 'login' ? <Login /> : <Signup />}
      </div>
    </div>
  );
};

// Quick Layout Styles
const containerStyle = {
  textAlign: 'center',
  backgroundColor: '#eef2f3',
  minHeight: '100vh'
};

const navStyle = {
  padding: '20px',
  backgroundColor: '#fff',
  boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  marginBottom: '20px'
};

const tab = {
  padding: '10px 20px',
  margin: '0 10px',
  cursor: 'pointer',
  border: 'none',
  background: 'none',
  fontSize: '16px'
};

const activeTab = {
  ...tab,
  fontWeight: 'bold',
  borderBottom: '2px solid #007bff',
  color: '#007bff'
};

const contentStyle = {
    display: 'flex',
    justifyContent: 'center'
};

export default StateBasics;