import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Returns Triage Desk — Streamlined Returns for Shopify',
  description: 'The Returns Triage Desk provides a streamlined intake, intelligent prioritization dashboard, and instant, exportable reports for Shopify return requests, eliminating manual data wrangling and enabling fast, consistent action.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-50 antialiased`}>
        {/* Demo Mode Banner */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs px-4 py-2 flex justify-between items-center">
          <span>⚡ Demo Mode — Returns Triage Desk · Built with NEXUS OS</span>
          <Link href="/dashboard/triage-desk" className="text-zinc-100 hover:text-white flex items-center gap-1">
            Open Dashboard <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="pt-9">
          {children}
        </div>
      </body>
    </html>
  );
}