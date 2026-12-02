'use client';
import { useEffect, useState } from 'react';
import { OBJECTS } from '@/data/objects';
import { ar } from '@/lib/sky';
import ObjectIcon from './ObjectIcon';
import ObjectImage from './ObjectImage';

const KEY = 'one-sky:v1';
const TOTAL = OBJECTS.length;

export default function Game() {
  const [found, setFound] = useState<number[]>([]);
  const [current, setCurrent] = useState<number | null>(null);

  // استرجاع التقدّم (داخل try/catch: قد يكون التخزين غير متاح)
  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (d && Array.isArray(d.found)) {
        const ids = d.found.filter((n: unknown) => OBJECTS.some((o) => o.id === n));
        setFound(ids);
        if (OBJECTS.some((o) => o.id === d.current)) setCurrent(d.current);
      }
    } catch { /* نتجاهل الخطأ ونكمل بدون حفظ */ }
  }, []);

  const save = (f: number[], c: number | null) => {
    try { localStorage.setItem(KEY, JSON.stringify({ found: f, current: c })); } catch { /* لا شيء */ }
  };

  const done = found.length === TOTAL;
  const obj = OBJECTS.find((o) => o.id === current) ?? null;

  const press = () => {
    if (done) { setFound([]); setCurrent(null); save([], null); return; }
    const rest = OBJECTS.filter((o) => !found.includes(o.id));
    const pick = rest[Math.floor(Math.random() * rest.length)];
    const next = [...found, pick.id];
    setFound(next); setCurrent(pick.id); save(next, pick.id);
  };

  const label = done ? 'ابدأ من جديد' : found.length ? 'اكتشف جرمًا آخر' : 'اكتشف جرمًا سماويًا';

  return (
    <section id="game" className="section" aria-labelledby="game-h">
      <h2 id="game-h" className="section-title">لعبة سماء واحدة</h2>
      <div className="game">
        <button className="btn" onClick={press}>{label}</button>
        <p className="counter" aria-live="polite">الأجرام المكتشفة: {ar(found.length)} من {ar(TOTAL)}</p>

        <div aria-live="polite">
          {obj ? (
            <article className="card" key={obj.id}>
              <ObjectImage obj={obj} />
              <div className="card-body">
                <div className="card-head">
                  <ObjectIcon kind={obj.icon} size={44} />
                  <span className="chip">{obj.type}</span>
                </div>
                <h3>{obj.name} <span dir="ltr">({obj.englishName})</span></h3>
                <h4>هل تعلم؟</h4>
                <p>{obj.fact}</p>
                <h4>كيف تراه من سمائنا؟</h4>
                <p>{obj.observe}</p>
              </div>
            </article>
          ) : (
            <p className="empty">اضغط على الزر لترى أول جرم سماوي.</p>
          )}
          {done && <p className="done">أحسنت! أكملت خريطة السماء كلها.</p>}
        </div>

        {found.length > 0 && (
          <ul className="tags" aria-label="الأجرام المكتشفة">
            {found.map((id) => {
              const foundObject = OBJECTS.find((o) => o.id === id);
              return <li key={id}>{foundObject?.name} <span dir="ltr">({foundObject?.englishName})</span></li>;
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
