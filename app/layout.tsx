import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Template CV Modern',
  description: 'CV modern niche masa kini - edit & unduh PDF',
  metadataBase: new URL('https://agentic-4c29e058.vercel.app'),
  openGraph: { title: 'Template CV Modern', description: 'CV modern niche masa kini', url: 'https://agentic-4c29e058.vercel.app', siteName: 'Template CV', type: 'website' },
  icons: { icon: '/favicon.ico' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
