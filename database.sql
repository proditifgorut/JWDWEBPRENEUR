-- =================================================================
-- FutureDev Training Platform - Database Schema
-- =================================================================
-- This SQL file defines the database structure for the application.
-- It is intended as a blueprint for a real SQL database (e.g., PostgreSQL, MySQL).
-- In the current web-based environment, this file is for reference only,
-- as the application uses localStorage to simulate a database.
-- =================================================================

-- Drop tables if they exist to start fresh
DROP TABLE IF EXISTS "enrollments";
DROP TABLE IF EXISTS "transaction_items";
DROP TABLE IF EXISTS "transactions";
DROP TABLE IF EXISTS "students";
DROP TABLE IF EXISTS "courses";
DROP TABLE IF EXISTS "products";
DROP TABLE IF EXISTS "users";

-- =================================================================
-- Table: users
-- Stores user accounts for authentication and authorization.
-- =================================================================
CREATE TABLE "users" (
  "id" SERIAL PRIMARY KEY,
  "email" VARCHAR(255) UNIQUE NOT NULL,
  "password" VARCHAR(255) NOT NULL, -- In a real app, this should be a hash
  "name" VARCHAR(255) NOT NULL,
  "role" VARCHAR(50) NOT NULL DEFAULT 'user', -- 'admin' or 'user'
  "avatar" TEXT,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- Table: products
-- Stores inventory items available for sale in the POS system.
-- =================================================================
CREATE TABLE "products" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(255) NOT NULL,
  "category" VARCHAR(100),
  "price" DECIMAL(10, 2) NOT NULL,
  "stock" INTEGER NOT NULL DEFAULT 0,
  "description" TEXT,
  "image" TEXT,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- Table: courses
-- Stores information about available training courses.
-- =================================================================
CREATE TABLE "courses" (
  "id" SERIAL PRIMARY KEY,
  "title" VARCHAR(255) NOT NULL,
  "description" TEXT,
  "instructor" VARCHAR(255),
  "duration" VARCHAR(100),
  "level" VARCHAR(50), -- 'Beginner', 'Intermediate', 'Advanced'
  "technology" VARCHAR(100),
  "price" DECIMAL(10, 2),
  "image" TEXT,
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- Table: students
-- Stores information about enrolled students.
-- =================================================================
CREATE TABLE "students" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(255) NOT NULL,
  "email" VARCHAR(255) UNIQUE NOT NULL,
  "phone" VARCHAR(50),
  "avatar" TEXT,
  "enrolled_date" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- Table: enrollments
-- A junction table to link students to courses and track progress.
-- =================================================================
CREATE TABLE "enrollments" (
  "id" SERIAL PRIMARY KEY,
  "student_id" INTEGER NOT NULL REFERENCES "students"("id") ON DELETE CASCADE,
  "course_id" INTEGER NOT NULL REFERENCES "courses"("id") ON DELETE CASCADE,
  "progress" INTEGER DEFAULT 0 CHECK ("progress" >= 0 AND "progress" <= 100),
  "status" VARCHAR(50) DEFAULT 'active', -- 'active', 'completed', 'dropped'
  "enrolled_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE ("student_id", "course_id")
);

-- =================================================================
-- Table: transactions
-- Stores master records for each sale from the POS system.
-- =================================================================
CREATE TABLE "transactions" (
  "id" SERIAL PRIMARY KEY,
  "customer_name" VARCHAR(255),
  "customer_email" VARCHAR(255),
  "total_amount" DECIMAL(10, 2) NOT NULL,
  "status" VARCHAR(50) NOT NULL, -- 'completed', 'pending', 'cancelled'
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =================================================================
-- Table: transaction_items
-- Stores individual items within a transaction.
-- =================================================================
CREATE TABLE "transaction_items" (
  "id" SERIAL PRIMARY KEY,
  "transaction_id" INTEGER NOT NULL REFERENCES "transactions"("id") ON DELETE CASCADE,
  "product_id" INTEGER NOT NULL REFERENCES "products"("id"),
  "quantity" INTEGER NOT NULL,
  "price_at_purchase" DECIMAL(10, 2) NOT NULL
);

-- =================================================================
-- Sample Data Insertion
-- =================================================================

-- Insert default users
INSERT INTO "users" ("email", "password", "name", "role", "avatar") VALUES
('admin@admin.com', 'admin', 'Admin User', 'admin', 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'),
('user@user.com', 'user', 'Regular User', 'user', 'https://api.dicebear.com/7.x/avataaars/svg?seed=user');

-- Insert sample products
INSERT INTO "products" ("name", "category", "price", "stock", "description", "image") VALUES
('AI-Powered Code Assistant', 'Software', 199.99, 50, 'Boost your productivity with an AI pair programmer.', 'https://picsum.photos/seed/software/300/300'),
('React Mastery Coursebook', 'Books', 49.99, 120, 'The ultimate guide to mastering React from beginner to advanced.', 'https://picsum.photos/seed/books/300/300'),
('Futuristic Mechanical Keyboard', 'Hardware', 150.00, 30, 'A sleek, ergonomic keyboard for developers.', 'https://picsum.photos/seed/hardware/300/300');

-- Insert sample courses
INSERT INTO "courses" ("title", "description", "instructor", "duration", "level", "technology", "price", "image") VALUES
('React for Beginners', 'Learn the fundamentals of React and build your first web app.', 'Jane Doe', '6 weeks', 'Beginner', 'React', 99.99, 'https://picsum.photos/seed/react/400/250'),
('Advanced TypeScript', 'Dive deep into TypeScript features for large-scale applications.', 'John Smith', '8 weeks', 'Advanced', 'TypeScript', 249.99, 'https://picsum.photos/seed/typescript/400/250'),
('Vue 3 & Composition API', 'Master the latest version of Vue and its powerful Composition API.', 'Alex Ray', '6 weeks', 'Intermediate', 'Vue', 199.99, 'https://picsum.photos/seed/vue/400/250');

-- Insert sample students
INSERT INTO "students" ("name", "email", "phone", "avatar") VALUES
('Alice Johnson', 'alice@example.com', '123-456-7890', 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice'),
('Bob Williams', 'bob@example.com', '987-654-3210', 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob');

-- Insert sample enrollments
-- Alice enrolls in React for Beginners
INSERT INTO "enrollments" ("student_id", "course_id", "progress", "status") VALUES
(1, 1, 75, 'active');
-- Bob enrolls in Advanced TypeScript
INSERT INTO "enrollments" ("student_id", "course_id", "progress", "status") VALUES
(2, 2, 30, 'active');

-- Insert a sample transaction
INSERT INTO "transactions" ("customer_name", "total_amount", "status") VALUES
('Charlie Brown', 199.99, 'completed');
-- Insert items for the transaction
INSERT INTO "transaction_items" ("transaction_id", "product_id", "quantity", "price_at_purchase") VALUES
(1, 1, 1, 199.99);
