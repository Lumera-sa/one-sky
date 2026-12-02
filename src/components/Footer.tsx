import Logo from './Logo';
import { SITE } from '@/data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <Logo />
      <p>نادي سديم الفلكي · ناسا سبيس آبس</p>
      <p className="muted">نشأنا تحت سماء واحدة</p>
      <p className="small">الصور من ناسا وويكيميديا كومنز، وتُنسب إلى أصحابها كما هو مكتوب على كل صورة.</p>
      <a href={SITE.url} target="_blank" rel="noopener noreferrer">lumera-sa.vercel.app</a>
    </footer>
  );
}
