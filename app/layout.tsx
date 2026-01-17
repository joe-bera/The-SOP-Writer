import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SOP Alchemist | AI Biz Automate',
  description: 'Transform messy transcripts into professional Standard Operating Procedures',
  keywords: ['SOP', 'Standard Operating Procedure', 'AI', 'Documentation', 'Process'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-slate-900 text-slate-100">
        {children}
      </body>
    </html>
  );
}
