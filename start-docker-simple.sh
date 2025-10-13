#!/bin/bash

echo "🚀 Starting Sales Platform Backend (Docker - Simple Mode)..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Try to run database migrations, but don't fail if they don't work
echo "🗄️ Attempting database migrations..."
npx prisma db push || echo "⚠️ Migrations failed, continuing without DB..."

# Try to seed data, but don't fail if it doesn't work
echo "🌱 Attempting to seed data..."
npm run seed || echo "⚠️ Seeding failed, continuing..."

# Start the application
echo "🚀 Starting server..."
exec npm start
