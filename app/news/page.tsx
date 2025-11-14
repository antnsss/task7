'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Container, Typography, Card, CardContent, Button, Stack } from '@mui/material';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';

interface News {
  id: string;
  title: string;
  content: string;
  author_id: string;
  created_at: string;
}

export default function NewsPage() {
  const [newsList, setNewsList] = useState<News[]>([]);
  const { user } = useAuth();

  const fetchNews = async () => {
    const { data, error } = await supabase.from('news').select('*').order('created_at', { ascending: false });
    if (error) console.error(error);
    else setNewsList(data as News[]);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('news').delete().eq('id', id);
    if (error) console.error(error);
    else fetchNews();
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography variant="h4">Latest News</Typography>
        {user && (
          <Link href="/news/create">
            <Button variant="contained">Create News</Button>
          </Link>
        )}
      </Stack>

      {newsList.map((news) => (
        <Card key={news.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{news.title}</Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              {new Date(news.created_at).toLocaleString()}
            </Typography>
            <Typography variant="body1">{news.content.slice(0, 100)}...</Typography>
            <Link href={`/news/${news.id}`}>
              <Button sx={{ mt: 1, mr: 1 }} variant="outlined">
                Read more
              </Button>
            </Link>
            {user?.id === news.author_id && (
              <>
                <Link href={`/news/edit/${news.id}`}>
                  <Button sx={{ mt: 1, mr: 1 }} variant="contained">
                    Edit
                  </Button>
                </Link>
                <Button sx={{ mt: 1 }} variant="outlined" color="error" onClick={() => handleDelete(news.id)}>
                  Delete
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
