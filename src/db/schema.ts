import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').default(''),
  role: text('role').notNull().default('viewer'), // 'admin' | 'viewer'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const projects = pgTable('projects', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  category: text('category').notNull(), // 'residential' | 'commercial' | 'architecture'
  year: text('year').notNull(),
  areaSqm: integer('area_sqm').notNull(),
  isSample: boolean('is_sample').notNull().default(true),
  isFeatured: boolean('is_featured').notNull().default(false),
  sortOrder: integer('sort_order').notNull().default(0),
  coverImage: text('cover_image').notNull(),
  galleryImages: jsonb('gallery_images').$type<string[]>().notNull().default([]),
  titleUz: text('title_uz').notNull(),
  titleRu: text('title_ru').notNull(),
  locationUz: text('location_uz').notNull(),
  locationRu: text('location_ru').notNull(),
  summaryUz: text('summary_uz').notNull(),
  summaryRu: text('summary_ru').notNull(),
  descriptionUz: text('description_uz').notNull(),
  descriptionRu: text('description_ru').notNull(),
  conceptUz: text('concept_uz').notNull(),
  conceptRu: text('concept_ru').notNull(),
  materialsUz: jsonb('materials_uz').$type<string[]>().notNull().default([]),
  materialsRu: jsonb('materials_ru').$type<string[]>().notNull().default([]),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const services = pgTable('services', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  numberCode: text('number_code').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  imageUrl: text('image_url').notNull(),
  titleUz: text('title_uz').notNull(),
  titleRu: text('title_ru').notNull(),
  shortDescUz: text('short_desc_uz').notNull(),
  shortDescRu: text('short_desc_ru').notNull(),
  descriptionUz: text('description_uz').notNull(),
  descriptionRu: text('description_ru').notNull(),
  deliverablesUz: jsonb('deliverables_uz').$type<string[]>().notNull().default([]),
  deliverablesRu: jsonb('deliverables_ru').$type<string[]>().notNull().default([]),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const teamMembers = pgTable('team_members', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  initials: text('initials').notNull(),
  sortOrder: integer('sort_order').notNull().default(0),
  isSample: boolean('is_sample').notNull().default(true),
  nameUz: text('name_uz').notNull(),
  nameRu: text('name_ru').notNull(),
  roleUz: text('role_uz').notNull(),
  roleRu: text('role_ru').notNull(),
  specialtyUz: text('specialty_uz').notNull(),
  specialtyRu: text('specialty_ru').notNull(),
  bioUz: text('bio_uz').notNull(),
  bioRu: text('bio_ru').notNull(),
  yearsLabel: text('years_label').notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull(),
  projectType: text('project_type').notNull(), // 'interior' | 'architecture' | 'visualization' | 'construction' | 'furniture' | 'other'
  contactMethod: text('contact_method').notNull(), // 'telegram' | 'phone' | 'email'
  areaEstimate: text('area_estimate').default(''),
  description: text('description').notNull(),
  locale: text('locale').notNull().default('uz'),
  status: text('status').notNull().default('new'), // 'new' | 'reviewing' | 'contacted' | 'archived'
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type UserRecord = typeof users.$inferSelect;
export type ProjectRecord = typeof projects.$inferSelect;
export type ServiceRecord = typeof services.$inferSelect;
export type TeamMemberRecord = typeof teamMembers.$inferSelect;
export type InquiryRecord = typeof inquiries.$inferSelect;
