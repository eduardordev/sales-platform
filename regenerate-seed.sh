#!/bin/bash

echo "🧹 Regenerating Seed Data..."

# Change to backend directory
cd backend

# Clear existing seed data
echo "🗑️ Clearing existing discount codes..."
npx prisma db execute --stdin <<< "DELETE FROM discount_codes;"

# Regenerate seed data
echo "🌱 Regenerating seed data..."
npm run seed

echo "✅ Seed data regenerated successfully!"
echo "📊 Current discount codes:"
npx prisma db execute --stdin <<< "SELECT code, type, value, description FROM discount_codes;"
