import { db } from './src/db/client';
import { doctors } from './src/db/schema';
import { migrate } from 'drizzle-orm/libsql/migrator';

const seed = async () => {
  console.log('Running migrations...');
  await migrate(db, { migrationsFolder: 'drizzle' });
  console.log('Migrations complete.');

  console.log('Seeding doctors...');
  
  const existing = await db.select().from(doctors).all();
  if (existing.length === 0) {
    await db.insert(doctors).values([
      { name: 'Dr. John Doe', specialty: 'General Practitioner' },
      { name: 'Dr. Jane Smith', specialty: 'Dermatologist' },
      { name: 'Dr. Emily White', specialty: 'Pediatrician' },
    ]);
    console.log('Seeding complete!');
  } else {
    console.log('Doctors already exist. Skipping.');
  }
};

seed();
