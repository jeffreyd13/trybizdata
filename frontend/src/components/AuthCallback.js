import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../utils/api';

export default function AuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();
  const hasProcessed = useRef(false);

  useEffect(() => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const processSession = async () => {
      try {
        const hash = location.hash;
        const params = new URLSearchParams(hash.substring(1));
        const sessionId = params.get('session_id');

        if (!sessionId) {
          navigate('/login');
          return;
        }

        const response = await api.post('/auth/session', { session_id: sessionId });
        
        // Store token in both cookie and localStorage for mobile compatibility
        const token = response.data.session_token;
        
        // Set cookie - simplified for better mobile support
        document.cookie = `session_token=${token}; path=/; max-age=604800; secure; samesite=strict`;
        
        // Also store in localStorage as fallback for mobile browsers
        localStorage.setItem('session_token', token);

        navigate('/dashboard', { state: { user: response.data.user }, replace: true });
      } catch (error) {
        console.error('Auth error:', error);
        navigate('/login');
      }
    };

    processSession();
  }, [location, navigate]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-neutral-600">Authenticating...</div>
    </div>
  );
}
