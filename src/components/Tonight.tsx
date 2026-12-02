'use client';
import { moonPhase, ar } from '@/lib/sky';

export default function Tonight() {
  const now = new Date('2026-12-13T18:00:00+02:00');
  const moon = moonPhase(now);
  const date = now.toLocaleDateString('ar-EG', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Africa/Cairo',
  });

  return (
    <section id="tonight" className="section" aria-labelledby="tonight-h">
      <h2 id="tonight-h" className="section-title">سماء الليلة</h2>
      <div className="tonight">
        <p className="date">{date}</p>
        <div className="moon-row">
          <figure className="moon-photo">
            <img src="/moon-dec-13-2026.jpg" alt="صورة حقيقية للقمر هلال متزايد" />
            <figcaption>صورة حقيقية —  Wikimedia Commons</figcaption>
          </figure>
          <div>
            <p className="moon-name">{moon.name}</p>
            <p className="muted">نسبة الإضاءة التقريبية: {ar(Math.round(moon.illumination * 100))}٪</p>
          </div>
        </div>
        <h3>ماذا نرى في بداية الليل؟</h3>
        <p>الثريا والتور عاليان فوق السماء، وتبدو كوكبة الجبار بوضوح مع تأخر الليل، والشعرى اليمانية لامعة جنوبًا.</p>
        <p className="small">المعلومات تقريبية لسماء مصر في بداية الليل. وللمواعيد الدقيقة يمكنك استخدام تطبيق «Stellarium».</p>
      </div>
    </section>
  );
}
