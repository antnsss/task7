'use client';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Container, Typography, Card, CardContent, Button } from '@mui/material';
import Link from 'next/link';

interface News {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

export default function NewsPage() {
  const [newsList, setNewsList] = useState<News[]>([]);

  useEffect(() => {
    const fetchNews = async () => {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) console.error(error);
      else setNewsList(data as News[]);
    };
    fetchNews();
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Latest News
      </Typography>
      {newsList.map((news) => (
        <Card key={news.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6">{news.title}</Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              {new Date(news.created_at).toLocaleString()}
            </Typography>
            <Typography variant="body1">
              {news.content.slice(0, 100)}...
            </Typography>
            <Link href={`/news/${news.id}`}>
              <Button sx={{ mt: 1 }} variant="outlined">
                Read more
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
