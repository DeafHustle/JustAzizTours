import { ReactNode } from 'react';
import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
}

export default function Layout({
  children,
  title = 'JustAziz Tours | Authentic Tanzania Safaris',
  description = 'Authentic Tanzania safari experiences led by locals. From the Serengeti to Zanzibar, we make your African dream a reality. Book direct with Aziz — no middlemen.'
}: LayoutProps) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content="Authentic Tanzania safaris led by locals. Serengeti, Ngorongoro & Zanzibar experiences. Book direct — no middlemen." />
      </Head>

      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
