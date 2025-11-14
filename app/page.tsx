'use client';
import { Container, Typography, Button } from '@mui/material';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <Container sx={{ mt: 4, textAlign: 'center' }}>
      <Typography variant="h2" gutterBottom>
        Welcome to News Portal
      </Typography>
      <Typography variant="h6" gutterBottom>
        {user ? `Hello, ${user.email}` : 'Discover the latest news or login to manage your content.'}
      </Typography>

      {!user && (
        <div style={{ marginTop: 20 }}>
          <Link href="/auth/login">
            <Button variant="contained" sx={{ mr: 2 }}>
              Login
            </Button>
          </Link>
          <Link href="/auth/signup">
            <Button variant="outlined">Signup</Button>
          </Link>
        </div>
      )}

      {user && (
        <div style={{ marginTop: 20 }}>
          <Link href="/news">
            <Button variant="contained">Go to News</Button>
          </Link>
        </div>
      )}
    </Container>
  );
}
