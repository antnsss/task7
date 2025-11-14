'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { Container, Typography, List, ListItem, Button, Box } from '@mui/material';
import Link from 'next/link';

export default function AdminPanel() {
  const { user } = useAuth();
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.app_metadata?.role === 'admin') {
      fetchAllNews();
    }
  }, [user]);

  const fetchAllNews = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error) setNews(data ?? []);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this news?')) return;
    await supabase.from('news').delete().eq('id', id);
    fetchAllNews();
  };

  if (!user || user.app_metadata?.role !== 'admin') return null;

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Admin Panel
      </Typography>

      {loading && <Typography>Loading...</Typography>}

      <List>
        {news.map((n) => (
          <ListItem key={n.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="subtitle1">{n.title}</Typography>
              <Typography variant="caption">Author ID: {n.author_id}</Typography>
            </Box>
            <Box>
              <Button component={Link} href={`/news/edit/${n.id}`} variant="outlined" sx={{ mr: 1 }}>
                Edit
              </Button>
              <Button color="error" variant="contained" onClick={() => handleDelete(n.id)}>
                Delete
              </Button>
            </Box>
          </ListItem>
        ))}
      </List>
    </Container>
  );
}
