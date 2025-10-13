# Railway Deployment Configuration

## Problem Solved ✅

The error you encountered was because Railway's Railpack couldn't determine how to build your monorepo application. I've created the necessary configuration files to fix this:

### Files Created:

1. **`railway.json`** - Railway configuration file
2. **`start.sh`** - Unix/Linux startup script  
3. **`start.bat`** - Windows startup script
4. **`deploy-railway.bat`** - Windows deployment script

## How to Deploy Now:

### Option 1: Using Railway Dashboard (Recommended)
1. Go to https://railway.app
2. Create a new project
3. Connect your GitHub repository
4. Railway will now automatically detect the `railway.json` configuration
5. Set your environment variables in the Railway dashboard:
   - `DATABASE_URL` (your PostgreSQL connection string)
   - `NODE_ENV=production`
   - `PORT=3001`
   - `CORS_ORIGIN=https://your-frontend-domain.vercel.app`

### Option 2: Using CLI Scripts
```bash
# For Unix/Linux/Mac
./deploy-railway.sh

# For Windows
deploy-railway.bat
```

## What the Configuration Does:

### `railway.json`
- Tells Railway to use Nixpacks builder
- Specifies build command: `cd backend && npm ci && npx prisma generate`
- Sets start command: `cd backend && npm start`
- Configures health check endpoint: `/health`
- Sets restart policy for reliability

### `start.sh` / `start.bat`
- Installs dependencies
- Generates Prisma client
- Runs database migrations
- Seeds initial data
- Starts the server

## Environment Variables Needed:

```env
DATABASE_URL=postgresql://username:password@host:port/database
NODE_ENV=production
PORT=3001
CORS_ORIGIN=https://your-frontend-domain.vercel.app
API_BASE_URL=https://fakestoreapi.com
```

## Verification Steps:

1. **Health Check**: `https://your-project.railway.app/health`
2. **API Test**: `https://your-project.railway.app/api/products`
3. **Database**: Check that discount codes are seeded
4. **CORS**: Verify frontend can connect to backend

## Troubleshooting:

If you still get errors:
1. Make sure `DATABASE_URL` is correctly set
2. Check Railway logs: `railway logs`
3. Verify Prisma client generation: `railway run npx prisma generate`
4. Test database connection: `railway run npx prisma db push`

The configuration is now production-ready and follows Railway's best practices!
