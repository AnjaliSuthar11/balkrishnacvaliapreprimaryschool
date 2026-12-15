import { Fredoka, Nunito } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ClickSparkles from '@/components/ClickSparkles';
import WhatsAppFab from '@/components/WhatsAppFab';
import { IMG } from '@/lib/data';

const fredoka = Fredoka({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fredoka',
});

const nunito = Nunito({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-nunito',
});

export const metadata = {
  title: {
    default: 'Shri Balkrishna C Valia Pre-Primary School | Andheri West, Mumbai',
    template: '%s | Shri Balkrishna C Valia Pre-Primary',
  },
  description:
    'A nurturing play-based pre-primary school in Andheri West, Mumbai, for Nursery, Junior KG and Senior KG. Joyful learning, confident children.',
  icons: {
    icon: IMG.favicon,
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFC93C',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="bg-paper font-body text-ink antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        {/* <WhatsAppFab /> */}
        <ClickSparkles />
      </body>
    </html>
  );
}
