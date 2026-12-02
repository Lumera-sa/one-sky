// قمر بمنظور نصف الكرة الشمالي: الجانب المضاء على اليمين عند التزايد
export default function MoonSvg({ fraction }: { fraction: number }) {
  const r = 48, c = 60;
  const k = Math.cos(2 * Math.PI * fraction);   // +1 محاق ... -1 بدر
  const rx = Math.abs(k) * r;
  const waxing = fraction < 0.5;
  const sweep = k > 0 ? 0 : 1;
  const lit = `M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A${rx} ${r} 0 0 ${sweep} ${c} ${c - r}Z`;
  return (
    <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true" focusable="false">
      <circle cx={c} cy={c} r={r} fill="var(--panel)" stroke="var(--gold)" strokeWidth="2" />
      <path d={lit} fill="var(--gold)" transform={waxing ? undefined : `translate(${2 * c} 0) scale(-1 1)`} />
    </svg>
  );
}
