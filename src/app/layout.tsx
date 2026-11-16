import { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { NavigationProgressBar } from '@/components/navigation-progress-bar';

export const metadata: Metadata = {
  title: 'Kesamben Fest 2026 — Run On Sunday 5K | Karang Taruna Kec. Kesamben Blitar',
  description:
    'Portal resmi pendaftaran tiket Run On Sunday 5K — Kesamben Fest 2026. Ajang lari santai Minggu pagi yang diadakan oleh Karang Taruna warga Kecamatan Kesamben, Kabupaten Blitar.',
  keywords: [
    'Kesamben Fest',
    'Run On Sunday 5K',
    'Karang Taruna Kesamben',
    'Lari Blitar',
    'Fun Run 5K',
    'Kecamatan Kesamben',
    'Kabupaten Blitar',
    'Tiket Lari',
  ],
  icons: {
    icon: [
      { url: '/logo-browser.jpg', type: 'image/jpeg' },
      { url: '/images/logo-browser.jpg', type: 'image/jpeg' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/logo-browser.jpg',
    apple: '/logo-browser.jpg',
  },
  openGraph: {
    title: 'Run On Sunday 5K — Kesamben Fest 2026',
    description: 'Daftar sekarang untuk ajang lari santai Run On Sunday 5K bersama Karang Taruna warga Kec. Kesamben, Kab. Blitar.',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDFe9-BLcTtgmd0pwpPUsWDzvAI-EapoR46nzVvkjEnuZZxLH7A0rtRxsmt0ZOp3uQUmWV5Si8yDPGH7k4sbL_3TpOR1ZMobV2xEXKCTxHn6Nuc5l9I8UWa10NWvZq-SUV0DTfq1Kg5j4sd8kGqZ9B68hbxt7y8H438edRlkrTd7n80n5F_9sz7-IHScTCPPPb6uZEbZqocjfFkzcb3ssTRLslLXJNN0f5fsCOxYKZCIG2wlg6rs0pcLQ'],
  },
  verification: {
    google: 'ZCK1twL_6-rPGrgqRBU4NXW8yhXjmJIe2nCPrjD9hvA',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="ZCK1twL_6-rPGrgqRBU4NXW8yhXjmJIe2nCPrjD9hvA" />
        <link rel="icon" href="/logo-browser.jpg" type="image/jpeg" />
        <link rel="shortcut icon" href="/logo-browser.jpg" />
        <link rel="apple-touch-icon" href="/logo-browser.jpg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;0,800;0,900;1,700;1,800;1,900&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#111220] text-[#e2e1f5] antialiased selection:bg-[#b0f032] selection:text-[#233600] flex flex-col font-sans"
      >
        <Suspense fallback={null}>
          <NavigationProgressBar />
        </Suspense>
        {children}
      </body>
    </html>
  );
}

