// تنزيل صور حقيقية من ويكيميديا كومنز (ناسا وESA غالبًا بترخيص حر) إلى public/images
// التشغيل:  npm run images
// إن فشلت صورة، افتح commons.wikimedia.org، ابحث عن صورة أخرى، وبدّل اسم الملف هنا.
import { writeFile, mkdir } from 'node:fs/promises';

const FILES = {
  'night-sky.jpg': 'Milky Way Night Sky Black Rock Desert Nevada.jpg',
  'moon-dec-13-2026.jpg': 'Waxing crescent moon (2).jpg',
  'sun.jpg': "The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA's_Solar_Dynamics_Observatory_-_20100819.jpg",
  'moon.jpg': 'FullMoon2010.jpg',
  'venus.jpg': 'Venus_from_Mariner_10.jpg',
  'mars.jpg': 'OSIRIS_Mars_true_color.jpg',
  'jupiter.jpg': 'Jupiter_and_its_shrunken_Great_Red_Spot.jpg',
  'saturn.jpg': 'Saturn_during_Equinox.jpg',
  'iss.jpg': 'International_Space_Station_after_undocking_of_STS-132.jpg',
  'sirius.jpg': 'Sirius_A_and_B_Hubble_photo.jpg',
  'orion-nebula.jpg': 'Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg',
  'pleiades.jpg': 'Pleiades_large.jpg',
  'andromeda.jpg': 'Andromeda Galaxy M31 - Heic1502a Full resolution.jpg',
  'polaris.jpg': 'Polaris (α UMi - 1 UMi).jpg',
};

await mkdir('public/images', { recursive: true });
let failed = 0;
for (const [out, title] of Object.entries(FILES)) {
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title)}?width=1200`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'OneSkyLumera/1.0 (educational project)' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const outputPath = out === 'night-sky.jpg' || out === 'moon-dec-13-2026.jpg'
      ? `public/${out}`
      : `public/images/${out}`;
    await writeFile(outputPath, Buffer.from(await res.arrayBuffer()));
    console.log('✔', out);
  } catch (e) {
    failed++; console.log('✘', out, '-', e.message, '(غيّر اسم الملف في هذا السكربت)');
  }
}
console.log(failed ? `\nتعذّر تنزيل ${failed} صورة، وستظهر أيقونتها بدلًا منها.` : '\nتم تنزيل كل الصور.');
console.log('تأكد من ترخيص كل صورة في صفحتها على ويكيميديا كومنز قبل نشرها تجاريًا.');
