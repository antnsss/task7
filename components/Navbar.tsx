'use client';
import Link from 'next/link';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth(); // беремо logout з контексту

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          News Portal
        </Typography>

        <Link href="/news" passHref>
          <Button color="inherit">News</Button>
        </Link>

        {!user && (
          <>
            <Link href="/auth/login" passHref>
              <Button color="inherit">Login</Button>
            </Link>
            <Link href="/auth/signup" passHref>
              <Button color="inherit">Signup</Button>
            </Link>
          </>
        )}

        {user && (
          <Button color="inherit" onClick={logout}>
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
