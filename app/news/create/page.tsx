'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Container, Typography, TextField, Button, Alert } from '@mui/material';
import { useAuth } from '../../../context/AuthContext';
import { supabase } from '../../../lib/supabaseClient';

export default function CreateNewsPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!user) return <Typography sx={{ mt: 4 }}>You must be logged in to create news.</Typography>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !content) {
      setErrorMsg('Please fill in all fields');
      return;
    }

    // Вставка новини з author_id = user.id
    const { data, error } = await supabase.from('news').insert([
      { title, content, author_id: user.id }
    ]);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setSuccessMsg('News created successfully!');
    setTitle('');
    setContent('');

    // Після успіху редірект на список новин
    router.push('/news');
  };

  return (
    <Container sx={{ mt: 4, maxWidth: 600 }}>
      <Typography variant="h4" gutterBottom>
        Create News
      </Typography>

      {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}
      {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}

      <form onSubmit={handleSubmit}>
        <TextField
          label="Title"
          fullWidth
          sx={{ mb: 2 }}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <TextField
          label="Content"
          multiline
          rows={6}
          fullWidth
          sx={{ mb: 2 }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <Button type="submit" variant="contained">
          Create
        </Button>
      </form>
    </Container>
  );
}
