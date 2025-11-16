import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import { setAuthToken } from './api/client';
import { useAuthStore } from './store/authStore';
import './index.css';

const queryClient = new QueryClient();
const token = localStorage.getItem('token');
if (token) setAuthToken(token);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);
