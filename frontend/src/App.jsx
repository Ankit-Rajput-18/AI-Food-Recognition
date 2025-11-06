import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './utils/ProtectedRoute';

import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';

import Landing from './pages/Landing';
import Home from './pages/Explore';
import FoodRecognition from './pages/FoodRecognition';
import AISuggestionPage from './pages/AISuggestionPage';
import CookWithMePage from './pages/CookWithMePage';

import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Dashboard from './pages/dashboard/Dashboard';
import Profile from './pages/Profile';

import About from './pages/static/About';
import Contact from './pages/static/Contact';
import PrivacyPolicy from './pages/static/PrivacyPolicy';
import Terms from './pages/static/Terms';
import ForgotPassword from './pages/static/ForgotPassword';

import './App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="App">
            <Navbar />
            <main className="main-content">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />

                {/* Protected Routes */}
                <Route path="/home" element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                } />
                
                <Route path="/recognize" element={
                  <ProtectedRoute>
                    <FoodRecognition />
                  </ProtectedRoute>
                } />
                
                <Route path="/suggest" element={
                  <ProtectedRoute>
                    <AISuggestionPage />
                  </ProtectedRoute>
                } />
                
                <Route path="/cook-with-me" element={
                  <ProtectedRoute>
                    <CookWithMePage />
                  </ProtectedRoute>
                } />
                
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } />
                
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } />
              </Routes>
            </main>
            <Footer />
            <ToastContainer position="top-right" autoClose={3000} theme="colored" />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;