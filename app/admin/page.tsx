import type { Metadata } from 'next';
import Link from 'next/link';
import AnonymousWall from '@/components/AnonymousWall';

export const metadata: Metadata = {
  title: 'Idiots moderation',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="mx-auto max-w-xl space-y-4 px-3 py-10 sm:px-6">
      <Link href="/" className="aero-link">Back to Luna’s Crib</Link>
      <AnonymousWall moderation />
    </main>
  );
}
