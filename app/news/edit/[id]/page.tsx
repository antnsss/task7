'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';

import { Container, Typography, TextField, Button, Alert } from '@mui/material';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabaseClient';




export default function EditNewsPage() {
  const params = useParams();
  const { id } = params;
  const router = useRouter();
  const { user } = useAuth()

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchNews = async () => {
      const { data, error } = await supabase.from('news').select('*').eq('id', id).single();
      if (error) setErrorMsg(error.message);
      else {
        if (data.author_id !== user?.id) {
          setErrorMsg('You are not allowed to edit this news');
          return;
        }
        setTitle(data.title);
        setContent(data.content);
      }
    };
    fetchNews();
  }, [id, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const { error } = await supabase.from('news').update({ title, content }).eq('id', id);
    if (error) setErrorMsg(error.message);
    else router.push('/news');
  };

  return (
    <Container sx={{ mt: 4, maxWidth: 600 }}>
      <Typography variant="h4" gutterBottom>
        Edit News
      </Typography>
      {errorMsg && <Alert severity="error">{errorMsg}</Alert>}
      <form onSubmit={handleSubmit}>
        <TextField label="Title" fullWidth sx={{ mb: 2 }} value={title} onChange={(e) => setTitle(e.target.value)} />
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
          Save
        </Button>
      </form>
    </Container>
  );
}
