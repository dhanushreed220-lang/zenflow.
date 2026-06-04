import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content="ZenFlow — AI-powered wellness, yoga, meditation & nutrition platform" />
        <meta name="keywords" content="yoga, meditation, wellness, AI health coach, nutrition, fitness" />
        <meta property="og:title" content="ZenFlow — Find Your Flow" />
        <meta property="og:description" content="AI-powered wellness platform for yoga, meditation, nutrition & fitness" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
