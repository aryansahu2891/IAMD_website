'use client';

import { useParams } from 'next/navigation';

export default function ServicePage() {
  const params = useParams();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Service: {params.slug}</h1>
      <p className="text-gray-600">Service details coming soon...</p>
    </div>
  );
}