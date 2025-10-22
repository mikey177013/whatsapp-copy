import React, { useState } from 'react';
import './App.css';
import MainLayout from './components/MainLayout';
import AuthScreen from './components/AuthScreen';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="App">
      {!isAuthenticated ? (
        <AuthScreen onAuthenticated={() => setIsAuthenticated(true)} />
      ) : (
        <MainLayout />
      )}
    </div>
  );
}

export default App;
