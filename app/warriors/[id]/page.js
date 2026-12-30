'use client';

import { useParams } from 'next/navigation';

export default function WarriorPage() {
  const params = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Warrior Profile</h1>
      <p className="text-gray-600">Warrior profile for ID: {params.id} coming soon...</p>
    </div>
  );
}