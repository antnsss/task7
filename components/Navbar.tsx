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
          Новосний портал
        </Typography>

        <Button color="inherit" component={Link} href="/news">
          Новини
        </Button>

        {!user && (
          <>
            <Button color="inherit" component={Link} href="/auth/login">
              Логін
            </Button>
            <Button color="inherit" component={Link} href="/auth/signup">
              Регістр
            </Button>
          </>
        )}

        {user && (
          <>
            <Button color="inherit" component={Link} href="/news/create">
              Створити новину
            </Button>
            <Button color="inherit" onClick={() => logout()}>
              Вийти
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
