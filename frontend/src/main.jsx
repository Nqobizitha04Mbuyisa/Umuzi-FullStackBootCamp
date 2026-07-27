import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3200,
          style: {
            background: '#4E342E',
            color: '#F8F5F2',
            borderRadius: '12px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            boxShadow: '0 10px 30px -12px rgba(78, 52, 46, 0.5)',
          },
          success: { iconTheme: { primary: '#C89B3C', secondary: '#F8F5F2' } },
          error: { iconTheme: { primary: '#C62828', secondary: '#F8F5F2' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
);
