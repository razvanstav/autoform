import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ghișeul AUR – Asistență administrativă, simplă și gratuită',
  description:
    'Nu știi ce acte îți trebuie? Îți explicăm simplu, pas cu pas. Serviciu gratuit de asistență administrativă și generare formulare pentru cetățenii din Peretu și împrejurimi.',
  keywords: [
    'Ghiseul AUR',
    'Peretu',
    'APIA',
    'Primaria Peretu',
    'Certificat fiscal',
    'Registru Agricol',
    'Acte necesare',
    'Asistenta administrativa',
  ],
  authors: [{ name: 'Ghiseul AUR Peretu' }],
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#FCFCFD] text-anthracite-900 selection:bg-aur-300 selection:text-black">
        {children}
      </body>
    </html>
  );
}
