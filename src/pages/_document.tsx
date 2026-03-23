import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <meta name="keywords" content="Tanzania safari, Serengeti safari, Zanzibar tours, Ngorongoro crater, hot air balloon safari, Tanzania travel, African safari, budget safari Tanzania" />
        <link rel="canonical" href="https://www.justaziztours.com/" />
        <meta property="og:url" content="https://www.justaziztours.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="JustAziz Tours" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              "name": "JustAziz Tours",
              "url": "https://www.justaziztours.com",
              "telephone": "+255758345905",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Stone Town, Zanzibar",
                "addressCountry": "TZ"
              },
              "description": "Authentic Tanzania safari experiences led by local guides.",
              "sameAs": [
                "https://www.instagram.com/justaziztours",
                "https://www.facebook.com/justaziztours"
              ]
            })
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
