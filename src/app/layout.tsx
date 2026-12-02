import type { Metadata, Viewport } from 'next';
import { Cairo, Montserrat } from 'next/font/google';
import './globals.css';

const cairo = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '600', '800'], display: 'swap', variable: '--font-ar' });
const montserrat = Montserrat({ subsets: ['latin'], weight: '800', display: 'swap', variable: '--font-en' });

const description = 'لعبة تفاعلية من فريق لوميرا ونادي سديم الفلكي: اكتشف ١٢ جرمًا سماويًا، وتعرّف على طريقة رصدها من سماء مصر، وتابع طور القمر الليلة.';

export const metadata: Metadata = {
  title: 'لوميرا | سماء واحدة',
  description,
  openGraph: { title: 'لوميرا | سماء واحدة', description, type: 'website', locale: 'ar_AR', images: ['/lumera-logo.png'] },
  twitter: { card: 'summary', title: 'لوميرا | سماء واحدة', description, images: ['/lumera-logo.png'] },
};
export const viewport: Viewport = { themeColor: '#0a0a0a', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
