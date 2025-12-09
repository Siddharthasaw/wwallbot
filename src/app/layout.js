
import "./globals.css";

import Header from "./layouts/Header";
import Footer from "./layouts/Footer";

export const metadata = {
  title: {
    default: 'yoforex | Premium Trading Solutions & Expert Signals',
    template: '%s | yoforex'
  },
  description: 'Access VIP trading signals, prop firm passing, account management, automated trading solutions, and expert consultations. Transform your trading journey with yoforex.',
  keywords: 'trading signals, prop firm, account management, automated trading, forex, trading bots, expert advisors, VIP signals',
  authors: [{ name: 'yoforex' }],
  openGraph: {
    title: 'yoforex | Premium Trading Solutions',
    description: 'Transform your trading journey with expert-led solutions.',
    url: 'https://yoforex.com',
    siteName: 'yoforex',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'yoforex | Premium Trading Solutions',
    description: 'Transform your trading journey with expert-led solutions.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Inter', sans-serif" }}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
