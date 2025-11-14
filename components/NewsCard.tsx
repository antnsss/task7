'use client';
import { Card, CardContent, Typography, CardActionArea } from '@mui/material';
import Link from 'next/link';
import { News } from '../types/news';

export default function NewsCard({ news }: { news: News }) {
  return (
    <Link href={`/news/${news.id}`} style={{ textDecoration: 'none' }}>
      <Card sx={{ mb: 2 }}>
        <CardActionArea>
          <CardContent>
            <Typography variant="h6">{news.title}</Typography>
            <Typography variant="body2" color="text.secondary">{news.content.slice(0, 100)}...</Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </Link>
  );
}
