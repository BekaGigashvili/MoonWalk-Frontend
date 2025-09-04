import './App.scss';
import { Canvas } from '@react-three/fiber';
import MoonScene from './components/MoonScene/MoonScene';
import { Typewriter } from 'react-simple-typewriter';
import Stars from './components/Stars/Stars';
import { useState } from 'react';
import EarthScene from './components/EarthScene/EarthScene'
import AuthPage from './components/AuthForm/AuthPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainPage from './components/MainPage/MainPage';
import HotelAdminPage from './components/HotelAdminPage/HotelAdminPage';
import ProtectedRoute from './components/ProtectedRoute';
import SystemAdminPage from './components/SystemAdminPage/SystemAdminPage';

function App() {
  const [clicked, setClicked] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showMoon, setShowMoon] = useState(true);
  const [showEarth, setShowEarth] = useState(false);

  const handleSpeedChange = (speed) => {

    if (clicked && speed <= 0 && !showForm) {
      setShowForm(true);
    }

    if (!showMoon && speed <= 3.7 && !showEarth) {
      setShowEarth(true);
    }
  };

  const handleLoginSuccess = (token) => {
    localStorage.setItem('jwt_token', token);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <div className="App">
            <Stars count={300} buttonClicked={clicked} onSpeedChange={handleSpeedChange} />

            <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
              <MoonScene buttonClicked={clicked} showMoon={showMoon} setShowMoon={setShowMoon} />
              {<EarthScene active={showEarth} />}
            </Canvas>

            {!clicked && (
              <>
                <div className="overlay-text">
                  <Typewriter
                    words={['Hello, explorer...', 'Welcome to the dark side of the moon.']}
                    loop={false}
                    cursor
                    cursorStyle="|"
                    typeSpeed={70}
                    deleteSpeed={40}
                    delaySpeed={1500}
                  />
                </div>
                <button className="zoom-button" onClick={() => setClicked(true)}>
                  Start Journey
                </button>
              </>
            )}
            {showForm && (
              <AuthPage onLoginSuccess={handleLoginSuccess} />
            )}
          </div>
        } />

        <Route path="/main" element={<MainPage />} />
        <Route
          path="/hotel-admin"
          element={
            <ProtectedRoute role="HOTEL_ADMIN">
              <HotelAdminPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/system-admin"
          element={
            <ProtectedRoute role="SYSTEM_ADMIN">
              <SystemAdminPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;