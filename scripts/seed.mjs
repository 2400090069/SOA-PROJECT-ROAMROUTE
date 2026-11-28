import { readFile } from 'node:fs/promises';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
try {
  const data = JSON.parse(await readFile(new URL('../src/lib/destinations.json', import.meta.url), 'utf8'));
  for (const place of data) {
    const destination = { name: place.name, state: place.state, region: place.region, latitude: place.lat, longitude: place.lng, tagline: place.tagline, description: place.description };
    await prisma.destination.upsert({ where: { id: place.id }, update: destination, create: { id: place.id, ...destination } });
  }
  console.log(`Seeded ${data.length} real-city destination records.`);
} finally {
  await prisma.$disconnect();
}
