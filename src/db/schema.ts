import { pgTable, serial, text, integer, timestamp, boolean, doublePrecision } from 'drizzle-orm/pg-core';

export const bookings = pgTable('bookings', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  personalNumber: text('personal_number').notNull(), // Swedish personnummer (e.g. YYMMDD-XXXX)
  packageName: text('package_name').notNull(),
  price: integer('price').notNull(), // in SEK
  paymentMethod: text('payment_method').notNull(), // 'swish', 'bankid_card', 'invoice', 'klarna'
  paymentStatus: text('payment_status').default('Pending').notNull(), // 'Pending', 'Paid', 'Failed'
  lessonDate: text('lesson_date').notNull(),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const simulatorScores = pgTable('simulator_scores', {
  id: serial('id').primaryKey(),
  driverName: text('driver_name').notNull(),
  score: integer('score').notNull(), // points out of 100 based on safety
  timeSpent: doublePrecision('time_spent').notNull(), // seconds taken to finish the simulator track
  mistakes: text('mistakes'), // comma-separated mistakes like "Speeding", "Ran Red Light"
  completedAt: timestamp('completed_at').defaultNow().notNull(),
});

export const reviews = pgTable('reviews', {
  id: serial('id').primaryKey(),
  authorName: text('author_name').notNull(),
  rating: integer('rating').notNull(), // 1 to 5 stars
  comment: text('comment').notNull(),
  courseName: text('course_name').notNull(), // e.g. "B-körkort", "Riskettan"
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
