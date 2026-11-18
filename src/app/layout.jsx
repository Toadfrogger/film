import { Plus_Jakarta_Sans, Syne } from 'next/font/google';
import './globals.css';
import { QuickLogProvider } from './components/QuickLogProvider';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-body',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata = {
  title: 'TV CLUB — Digital Cassette Vault',
  description:
    'Archiving 2000s TV memory systems. Track shows, log episodes, and relive Y2K nostalgia.',
  viewport: 'width=device-width, initial-scale=1.0',
  other: { 'shell-type': 'web_standard' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${syne.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="bg-surface font-body-md text-on-surface antialiased">
        <QuickLogProvider>{children}</QuickLogProvider>
      </body>
    </html>
  );
}