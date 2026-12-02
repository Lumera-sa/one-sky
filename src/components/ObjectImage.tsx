'use client';
import { useState } from 'react';
import Image from 'next/image';
import ObjectIcon from './ObjectIcon';
import type { SkyObject } from '@/data/objects';

// صورة حقيقية من public/images، وإن لم توجد تظهر الأيقونة بدلًا منها
export default function ObjectImage({ obj }: { obj: SkyObject }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="media" aria-hidden={failed ? 'true' : undefined}>
      {failed ? (
        <div className="media-fallback"><ObjectIcon kind={obj.icon} /></div>
      ) : (
        <>
          <Image src={`/images/${obj.image}`} alt={`صورة ${obj.name}`} fill sizes="(max-width: 700px) 100vw, 640px"
            className="media-img" onError={() => setFailed(true)} />
          <span className="credit" dir="ltr">{obj.credit}</span>
        </>
      )}
    </div>
  );
}
