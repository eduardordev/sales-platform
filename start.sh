#!/bin/bash

echo "🚀 Starting Sales Platform Backend..."

# Change to backend directory
cd backend

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Run database migrations
echo "🗄️ Running database migrations..."
npx prisma db push

# Clear existing seed data and regenerate
echo "🧹 Clearing existing seed data..."
npx prisma db seed --reset

# Seed initial data
echo "🌱 Seeding initial data..."
npm run seed

# Start the application
echo "🚀 Starting server..."
npm start
