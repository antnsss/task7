'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabaseClient';
import { useParams } from 'next/navigation';
import { Container, Typography } from '@mui/material';

interface News {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

export default function NewsDetailPage() {
  const params = useParams();
  const { id } = params;
  const [news, setNews] = useState<News | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      const { data, error } = await supabase.from('news').select('*').eq('id', id).single();
      if (error) console.error(error);
      else setNews(data as News);
    };
    fetchNews();
  }, [id]);

  if (!news) return <Container sx={{ mt: 4 }}>Loading...</Container>;

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>{news.title}</Typography>
      <Typography variant="body2" gutterBottom>{new Date(news.created_at).toLocaleString()}</Typography>
      <Typography variant="body1">{news.content}</Typography>
    </Container>
  );
}
