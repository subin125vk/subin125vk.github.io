import '@fontsource/anton';
import '@fontsource-variable/hanken-grotesk';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';
import Footer from '@/components/Footer';

const title = 'Subin Kurian Varghese, senior software engineer';
const description = 'I design and build the systems that carry messages between banks.';

export const metadata = {
  title: { default: title, template: '%s, Subin Kurian Varghese' },
  description,
  openGraph: { type: 'website', title, description },
};

export const viewport = { themeColor: '#12151c' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
