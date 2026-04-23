import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { ScrollToTopButton } from "../components/ScrollToTopButton";
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Chairlocation UI',
  description: 'UI recreation',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <link href='https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css' rel='stylesheet' />
      </head>
      <body className="font-poppins">
        {children}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
