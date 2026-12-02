import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Tonight from '@/components/Tonight';
import About from '@/components/About';
import Footer from '@/components/Footer';
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">انتقل إلى المحتوى</a>
      <Header />
      <main id="main">
        <Hero />
        <Tonight />
        <About />
      </main>
      <Footer />
    </>
  );
}
