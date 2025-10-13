#!/bin/bash

echo "🚀 Starting Sales Platform Backend (Docker)..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma client
echo "🔧 Generating Prisma client..."
npx prisma generate

# Run database migrations (with error handling)
echo "🗄️ Running database migrations..."
if npx prisma db push; then
    echo "✅ Database migrations successful"
else
    echo "⚠️ Database migrations failed, but continuing..."
fi

# Clear existing seed data and regenerate (with error handling)
echo "🧹 Clearing existing seed data..."
if npx prisma db seed --reset; then
    echo "✅ Seed reset successful"
else
    echo "⚠️ Seed reset failed, but continuing..."
fi

# Seed initial data (with error handling)
echo "🌱 Seeding initial data..."
if npm run seed; then
    echo "✅ Seed data populated successfully"
else
    echo "⚠️ Seed data population failed, but continuing..."
fi

# Start the application
echo "🚀 Starting server..."
exec npm start
