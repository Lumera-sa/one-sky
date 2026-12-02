// حسابات طور القمر واقتراح الموسم (تقريبية لسماء مصر ~٢٧°ش)
const SYNODIC = 29.530588853;
const REF_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14);

export function moonPhase(date: Date) {
  const days = (date.getTime() - REF_NEW_MOON) / 86400000;
  const age = ((days % SYNODIC) + SYNODIC) % SYNODIC;
  const fraction = age / SYNODIC; // 0..1
  const illumination = (1 - Math.cos(2 * Math.PI * fraction)) / 2;
  const names: [number, string][] = [
    [1.85, 'محاق'], [5.54, 'هلال متزايد'], [9.23, 'تربيع أول'], [12.92, 'أحدب متزايد'],
    [16.61, 'بدر'], [20.3, 'أحدب متناقص'], [23.99, 'تربيع أخير'], [27.68, 'هلال متناقص'],
  ];
  const name = names.find(([max]) => age < max)?.[1] ?? 'محاق';
  return { age, fraction, illumination, name };
}

export function seasonalTip(month: number) {
  // month: 0..11
  if (month >= 8 && month <= 10) return 'المرأة المسلسلة والفرس الأعظم عاليًا، ثم الثريا والجبار مع تأخر الليل.';
  if (month === 11 || month <= 1) return 'الثور والثريا، ثم الجبار والشعرى اليمانية في جنوب السماء.';
  if (month >= 2 && month <= 4) return 'كوكبة الأسد والدب الأكبر عاليًا في السماء.';
  return 'العقرب في الجنوب، والمثلث الصيفي ودرب التبانة في سماء مظلمة.';
}

export const ar = (n: number) => n.toLocaleString('ar-EG');
