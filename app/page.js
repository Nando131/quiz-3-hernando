// app/page.js
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from 'antd';

export default function HomePage() {
  return (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h1>Welcome to My App</h1>
      <p>Ini halaman utama.</p>
      <Link href="/grid-quiz">
        <Button type="primary">Go to Grid Quiz</Button>
      </Link>
    </div>
  );
}
