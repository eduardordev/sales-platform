@echo off
echo 🧹 Regenerating Seed Data...

REM Change to backend directory
cd backend

REM Clear existing seed data
echo 🗑️ Clearing existing discount codes...
echo DELETE FROM discount_codes; | npx prisma db execute --stdin

REM Regenerate seed data
echo 🌱 Regenerating seed data...
npm run seed

echo ✅ Seed data regenerated successfully!
echo 📊 Current discount codes:
echo SELECT code, type, value, description FROM discount_codes; | npx prisma db execute --stdin
