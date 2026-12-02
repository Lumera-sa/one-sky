import LumeraWheel from './LumeraWheel';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <h1>سماء واحدة</h1>
      <p className="slogan-ar">نشأنا تحت سماء واحدة</p>
      <p className="slogan-en" dir="ltr">We grew up under the same sky</p>
      <LumeraWheel />
    </section>
  );
}
