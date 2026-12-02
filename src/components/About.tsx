import { SITE } from '@/data/site';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-h">
      <h2 id="about-h" className="section-title">عن لوميرا</h2>
      {/* ✏️ النص من src/data/site.ts */}
      <div className="about">{SITE.about.map((t, i) => <p key={i}>{t}</p>)}</div>
    </section>
  );
}
