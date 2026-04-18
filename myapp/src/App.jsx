import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import Api from "./components/Api";

function App() {
  const [view, setView] = useState('login');
  const [userName, setUserName] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.title = `My App | ${view.charAt(0).toUpperCase() + view.slice(1)}`;
  }, [view]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // 2. Handle successful login/signup by redirecting to the store
  const handleAuthSuccess = (name) => {
    setUserName(name);
    setView('store'); // Automatically switch to store view after login
  };

  return (
    <div style={{ 
      backgroundColor: isDarkMode ? '#121212' : '#f4f7f6', 
      minHeight: '100vh',
      transition: 'background-color 0.3s ease',
      color: isDarkMode ? '#ffffff' : '#000000'
    }}>
          
      {userName && (
        <div style={styles.welcomeBanner}>
          Welcome, <strong>{userName}</strong>!
        </div>
      )}

      <Navbar 
        onViewChange={setView}
        isDarkMode={isDarkMode} 
        toggleDarkMode={toggleDarkMode}
      />
      
      <main style={{
        ...styles.mainContainer,
        backgroundColor: 'transparent', // Use the parent div's color
        alignItems: view === 'store' ? 'flex-start' : 'center' // Align store to top, login to center
      }}>
        {/* 3. Logic to switch between Login, Signup, and Store */}
        {view === 'login' && (
          <Login onLoginSuccess={handleAuthSuccess} isDarkMode={isDarkMode} />
        )}
        
        {view === 'signup' && (
          <Signup onSignupSuccess={handleAuthSuccess} isDarkMode={isDarkMode}/>
        )}

        {view === 'store' && (
          <Api isDarkMode={isDarkMode} />
        )}
      </main>
    </div>
  );
}

const styles = {
  welcomeBanner: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px',
    textAlign: 'center',
    fontSize: '18px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  mainContainer: {
    padding: '20px',
    minHeight: '80vh',
    display: 'flex',
    justifyContent: 'center',
  }
};

export default App;