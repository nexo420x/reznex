'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function AdminPortrait({ size = 40 }: { size?: number }) {
  const [failed, setFailed] = useState(false);
  return <span className="admin-portrait" style={{ width: size, height: size }}>
    {failed ? <span aria-label="Petru">P</span> : <Image src="/petru2.png" alt="Petru" width={size} height={size} onError={() => setFailed(true)} className="h-full w-full object-cover" />}
  </span>;
}
