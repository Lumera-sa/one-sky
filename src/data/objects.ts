// ✏️ مصدر بيانات الأجرام الاثني عشر. الصور في public/images/<image>
// يمكنك تغيير أي نص أو اسم ملف صورة من هنا.
export type IconKind =
  | 'sun' | 'moon' | 'planet' | 'jupiter' | 'saturn' | 'station'
  | 'star' | 'cluster' | 'nebula' | 'galaxy';

export interface SkyObject {
  id: number; name: string; type: string; icon: IconKind;
  englishName: string;
  fact: string; observe: string;
  image: string; credit: string;
}

export const OBJECTS: SkyObject[] = [
  { id: 1, name: 'الشمس', englishName: 'Sun', type: 'نجم', icon: 'sun', image: 'sun.jpg', credit: 'NASA / SDO',
    fact: 'تضم الشمس نحو ٩٩٫٨٦٪ من كتلة المجموعة الشمسية كلها.',
    observe: 'لا تنظر إليها مباشرة أبدًا، لا بالعين المجردة ولا بالتلسكوب دون مرشح شمسي معتمد.' },
  { id: 2, name: 'القمر', englishName: 'Moon', type: 'تابع طبيعي', icon: 'moon', image: 'moon.jpg', credit: 'Wikimedia Commons',
    fact: 'يبتعد القمر عن الأرض نحو ٣٫٨ سنتيمترات كل عام.',
    observe: 'يُرى بالعين المجردة، وأفضل وقت لرصد تضاريسه قرب مرحلة التربيع، حين تكون ظلال الجبال والفوهات طويلة.' },
  { id: 3, name: 'الزهرة', englishName: 'Venus', type: 'كوكب', icon: 'planet', image: 'venus.jpg', credit: 'NASA / Mariner 10',
    fact: 'يوم الزهرة أطول من سنتها؛ فهي تدور حول نفسها مرة كل نحو ٢٤٣ يومًا أرضيًا، وتدور حول الشمس مرة كل نحو ٢٢٥ يومًا.',
    observe: 'هي ألمع كوكب في سمائنا، وتُرى قبيل الشروق أو بعد الغروب بقليل، ولهذا تُسمى نجمة الصباح أو نجمة المساء.' },
  { id: 4, name: 'المريخ', englishName: 'Mars', type: 'كوكب', icon: 'planet', image: 'mars.jpg', credit: 'ESA',
    fact: 'على المريخ أعلى جبل في المجموعة الشمسية، وهو بركان أوليمبوس الذي يرتفع نحو ٢٢ كيلومترًا.',
    observe: 'يظهر كنقطة برتقالية مائلة إلى الحمرة، ويختلف سطوعه كثيرًا بحسب قربه من الأرض.' },
  { id: 5, name: 'المشتري', englishName: 'Jupiter', type: 'كوكب', icon: 'jupiter', image: 'jupiter.jpg', credit: 'NASA',
    fact: 'البقعة الحمراء العظمى عاصفة هائلة يرصدها الفلكيون منذ أكثر من ١٥٠ عامًا.',
    observe: 'يظهر كنجمة شديدة اللمعان، وبمنظار جيد أو تلسكوب صغير تُرى أكبر أقماره الأربعة كنقاط صغيرة بجانبه.' },
  { id: 6, name: 'زحل', englishName: 'Saturn', type: 'كوكب', icon: 'saturn', image: 'saturn.jpg', credit: 'NASA / Cassini',
    fact: 'كثافة زحل أقل من كثافة الماء، فلو وُجد حوض ماء ضخم بما يكفي لطفا فيه.',
    observe: 'تحتاج إلى تلسكوب صغير لترى حلقاته، وهي من أجمل مناظر السماء.' },
  { id: 7, name: 'محطة الفضاء الدولية', englishName: 'International Space Station', type: 'مركبة مأهولة', icon: 'station', image: 'iss.jpg', credit: 'NASA',
    fact: 'تدور حول الأرض مرة كل نحو ٩٠ دقيقة، أي أن روّادها يشهدون نحو ١٦ شروقًا للشمس كل يوم.',
    observe: 'تظهر كنقطة شديدة اللمعان تعبر السماء في بضع دقائق دون أن تومض. تحقق من موعد مرورها فوقنا عبر موقع «Spot the Station» التابع لناسا.' },
  { id: 8, name: 'الشعرى اليمانية', englishName: 'Sirius', type: 'نجم', icon: 'star', image: 'sirius.jpg', credit: 'NASA / ESA Hubble',
    fact: 'هي ألمع نجم في سماء الليل، وتبعد نحو ٨٫٦ سنوات ضوئية. وكان قدماء المصريين يربطون بين ظهورها قبيل الشروق وقرب فيضان النيل.',
    observe: 'تُرى في الشتاء جنوب كوكبة الجبار، ويسهل العثور عليها بتتبع خط حزام الجبار نحو الأسفل.' },
  { id: 9, name: 'سديم الجبار', englishName: 'Orion Nebula', type: 'سديم', icon: 'nebula', image: 'orion-nebula.jpg', credit: 'NASA / ESA Hubble',
    fact: 'سحابة هائلة من الغاز والغبار تولد فيها نجوم جديدة، وتبعد نحو ١٣٠٠ سنة ضوئية.',
    observe: 'تُرى بالعين المجردة كبقعة ضبابية خافتة في «سيف» الجبار، تحت حزامه الثلاثي، في ليالي الشتاء المظلمة.' },
  { id: 10, name: 'الثريا', englishName: 'Pleiades', type: 'عنقود نجمي', icon: 'cluster', image: 'pleiades.jpg', credit: 'NASA / ESA Hubble',
    fact: 'عنقود نجمي يضم أكثر من ألف نجم، لا يُرى منها بالعين المجردة سوى ستة أو سبعة.',
    observe: 'تُرى كمجموعة صغيرة متقاربة من النجوم في كوكبة الثور، وتظهر في الخريف والشتاء.' },
  { id: 11, name: 'مجرة المرأة المسلسلة', englishName: 'Andromeda Galaxy', type: 'مجرة', icon: 'galaxy', image: 'andromeda.jpg', credit: 'NASA / ESA Hubble',
    fact: 'هي أقرب مجرة حلزونية كبيرة إلينا، وتبعد نحو ٢٫٥ مليون سنة ضوئية، وهي من أبعد الأجرام التي تُرى بالعين المجردة.',
    observe: 'تُرى كلطخة ضبابية بيضاوية في ليلة مظلمة بعيدًا عن أضواء المدينة، وأفضل وقت لرصدها في الخريف.' },
  { id: 12, name: 'النجم القطبي', englishName: 'Polaris', type: 'نجم', icon: 'star', image: 'polaris.jpg', credit: 'Wikimedia Commons',
    fact: 'يبدو شبه ثابت في السماء بينما تدور باقي النجوم حوله، لأنه يقع قرب محور دوران الأرض.',
    observe: 'ارتفاعه فوق الأفق الشمالي يساوي تقريبًا خط عرض مكانك؛ أي نحو ٢٧ درجة في أسيوط.' },
];
