'use client';

import Link from 'next/link';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          News Portal
        </Typography>

        <Button color="inherit" component={Link} href="/news">
          News
        </Button>

        {!user && (
          <>
            <Button color="inherit" component={Link} href="/auth/login">
              Login
            </Button>
            <Button color="inherit" component={Link} href="/auth/signup">
              Signup
            </Button>
          </>
        )}

        {user && (
          <>
            <Button color="inherit" component={Link} href="/news/create">
              Create News
            </Button>
            <Button color="inherit" onClick={() => logout()}>
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
