import Link from 'next/link';

export default function Home() {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Online Hotel Order System</h1>
      <Link href="/hotels">View Hotels</Link>
    </div>
  );
}

