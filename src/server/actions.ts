
import { createServerFn } from '@tanstack/react-start';
import { db } from '../db/client';
import { queues, patients, doctors } from '../db/schema';
import { eq, sql } from 'drizzle-orm';

interface CreateQueueInput {
  patientName: string;
  patientPhone: string;
  doctorId: number;
}

export const createQueueAction = createServerFn({ method: 'POST' })
  .handler(async ({ data }: { data: any }) => {
    const input = data as CreateQueueInput;
    const { patientName, patientPhone, doctorId } = input;

    let patient = await db
      .select()
      .from(patients)
      .where(eq(patients.phone, patientPhone))
      .get();

    if (!patient) {
      const result = await db
        .insert(patients)
        .values({
          name: patientName,
          phone: patientPhone,
        })
        .returning();
      patient = result[0];
    }

    const lastQueue = await db
      .select({ max: sql<number>`max(${queues.queueNumber})` })
      .from(queues)
      .where(eq(queues.doctorId, doctorId))
      .get();

    const nextQueueNumber = (lastQueue?.max || 0) + 1;

    const newQueue = await db
      .insert(queues)
      .values({
        patientId: patient.id,
        doctorId: doctorId,
        queueNumber: nextQueueNumber,
        status: 'waiting',
      })
      .returning();

    return {
      success: true,
      queue: newQueue[0],
      doctor: (await db.select().from(doctors).where(eq(doctors.id, doctorId)).get()),
    };
  });


export const getDoctorsAction = createServerFn({ method: 'GET' }).handler(async () => {
  const docs = await db.select().from(doctors).all();
  return docs;
});

export const getDoctorQueueAction = createServerFn({ method: 'GET' })
  .handler(async ({ data }: { data: any }) => {
    const doctorId = Number(data); // data might be string from URL param
    if (!doctorId) return [];

    const result = await db
      .select({
        id: queues.id,
        queueNumber: queues.queueNumber,
        status: queues.status,
        patientName: patients.name,
        patientPhone: patients.phone,
      })
      .from(queues)
      .leftJoin(patients, eq(queues.patientId, patients.id))
      .where(eq(queues.doctorId, doctorId))
      .orderBy(queues.queueNumber)
      .all();

    return result;
  });
