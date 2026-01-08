import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema';
import dotenv from 'dotenv';
import { migrate } from 'drizzle-orm/libsql/migrator';

dotenv.config();

const dbUrl = process.env.DATABASE_URL || 'file:sqlite.db';
const client = createClient({ url: dbUrl });
export const db = drizzle(client, { schema });

const runMigrations = async () => {
  if (dbUrl === ':memory:' || dbUrl.startsWith('file:') || dbUrl.startsWith('libsql:')) {
    try {
      await migrate(db, { migrationsFolder: 'drizzle' });
    
      const initialDoctors = await db.select().from(schema.doctors).all();
      if (initialDoctors.length === 0) {
        await db.insert(schema.doctors).values([
          { name: 'Dr. John Doe', specialty: 'General Practitioner' },
          { name: 'Dr. Jane Smith', specialty: 'Dermatologist' },
          { name: 'Dr. Emily White', specialty: 'Pediatrician' },
        ]);
        console.log('Database seeded successfully.');
      }
    } catch (e) {
      console.error('Migration/Seeding failed:', e);
    }
  }
};

runMigrations();
