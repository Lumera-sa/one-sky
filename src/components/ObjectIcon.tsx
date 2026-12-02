import type { IconKind } from '@/data/objects';

// أيقونات SVG مسطحة بلون واحد (ذهبي)
export default function ObjectIcon({ kind, size = 96 }: { kind: IconKind; size?: number }) {
  const p = { fill: 'none', stroke: 'var(--gold)', strokeWidth: 2.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const f = { fill: 'var(--gold)' };
  let body: React.ReactNode;
  switch (kind) {
    case 'sun':
      body = <><circle cx="32" cy="32" r="11" {...p} />{Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a);
        return <line key={i} x1={32 + c * 17} y1={32 + s * 17} x2={32 + c * 26} y2={32 + s * 26} {...p} />;
      })}</>; break;
    case 'moon':
      body = <path d="M42 10A24 24 0 1 0 54 42A19 19 0 0 1 42 10Z" {...p} />; break;
    case 'planet':
      body = <><circle cx="32" cy="32" r="18" {...p} /><path d="M20 24c6 3 18 3 24 0" {...p} opacity=".5" /></>; break;
    case 'jupiter':
      body = <><circle cx="32" cy="32" r="20" {...p} /><path d="M13 26h38M12 34h40M16 42h32" {...p} /><ellipse cx="40" cy="38" rx="4" ry="2.5" {...f} /></>; break;
    case 'saturn':
      body = <><circle cx="32" cy="32" r="12" {...p} /><ellipse cx="32" cy="32" rx="28" ry="8" transform="rotate(-20 32 32)" {...p} /></>; break;
    case 'station':
      body = <><rect x="27" y="26" width="10" height="12" rx="2" {...p} /><path d="M32 26V14M32 38v12M8 18h14v8H8zM42 38h14v8H42zM8 38h14v8H8zM42 18h14v8H42z" {...p} /></>; break;
    case 'star':
      body = <path d="M32 6C34 24 40 30 58 32C40 34 34 40 32 58C30 40 24 34 6 32C24 30 30 24 32 6Z" {...p} />; break;
    case 'cluster':
      body = <>{[[32, 14, 3], [18, 26, 2.5], [46, 24, 2.5], [26, 38, 3.5], [42, 40, 2.5], [32, 52, 2], [14, 44, 2], [50, 52, 2]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} {...f} />)}</>; break;
    case 'nebula':
      body = <><circle cx="32" cy="32" r="22" {...p} strokeDasharray="4 6" /><circle cx="32" cy="32" r="12" {...p} strokeDasharray="3 5" /><circle cx="32" cy="32" r="3" {...f} /></>; break;
    case 'galaxy':
      body = <g transform="rotate(-25 32 32)"><ellipse cx="32" cy="32" rx="26" ry="11" {...p} /><path d="M10 32c10-10 34 10 44 0" {...p} /><circle cx="32" cy="32" r="3" {...f} /></g>; break;
  }
  return <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">{body}</svg>;
}
