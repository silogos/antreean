import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const patients = sqliteTable('patients', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
});

export const doctors = sqliteTable('doctors', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  specialty: text('specialty').notNull(),
});

export const queues = sqliteTable('queues', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  patientId: integer('patient_id')
    .notNull()
    .references(() => patients.id),
  doctorId: integer('doctor_id')
    .notNull()
    .references(() => doctors.id),
  queueNumber: integer('queue_number').notNull(),
  status: text('status').default('waiting'),
});
