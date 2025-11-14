'use client';
import { ReactNode } from 'react';
import { AuthProvider } from '../context/AuthContext';
import { CssBaseline } from '@mui/material';
import Navbar from './Navbar';

export default function ClientProviderWrapper({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <CssBaseline />
      <Navbar />
      {children}
    </AuthProvider>
  );
}
