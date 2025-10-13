@echo off
echo 🚀 Starting Sales Platform Backend...

REM Change to backend directory
cd backend

REM Install dependencies
echo 📦 Installing dependencies...
npm install

REM Generate Prisma client
echo 🔧 Generating Prisma client...
npx prisma generate

REM Run database migrations
echo 🗄️ Running database migrations...
npx prisma db push

REM Clear existing seed data and regenerate
echo 🧹 Clearing existing seed data...
npx prisma db seed --reset

REM Seed initial data
echo 🌱 Seeding initial data...
npm run seed

REM Start the application
echo 🚀 Starting server...
npm start
