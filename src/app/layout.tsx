import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import ThreeColumnLayout from '@/components/layout/ThreeColumnLayout';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'Infzpop — B2B Influencer Analytics',
  description: 'Verify influencers with ER, Fit Score, Growth/Risk metrics. Export reports and build campaign lists.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThreeColumnLayout>{children}</ThreeColumnLayout>
      </body>
    </html>
  );
}
