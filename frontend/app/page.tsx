'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white px-6 text-center">

      <div className="max-w-xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Todo AI ✨
        </h1>

        <p className="text-gray-600 mb-8">
          Your smart task manager powered by AI.
        </p>

        <div className="flex gap-4 justify-center">
          <Link href="/login">
            <Button className="bg-yellow-400 hover:bg-yellow-500 text-black">
              Login
            </Button>
          </Link>

          <Link href="/register">
            <Button variant="secondary" className="border">
              Register
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
