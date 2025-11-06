import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Set default theme
if (!localStorage.getItem('theme')) {
  localStorage.setItem('theme', 'light');
}
document.documentElement.setAttribute('data-theme', localStorage.getItem('theme'));

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
