import Header from '@/components/Header';
import Game from '@/components/Game';
import Footer from '@/components/Footer';

export default function GamePage() {
  return (
    <>
      <a className="skip" href="#game-main">انتقل إلى المحتوى</a>
      <Header />
      <main id="game-main">
        <Game />
      </main>
      <Footer />
    </>
  );
}
