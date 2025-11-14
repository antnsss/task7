import './globals.css';
import { ReactNode } from 'react';
import ClientProviderWrapper from '../components/ClientProviderWrapper';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientProviderWrapper>{children}</ClientProviderWrapper>
      </body>
    </html>
  );
}
