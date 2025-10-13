# Scripts para manejar diferentes entornos

## Para Docker Local
```bash
# Configurar para Docker
echo "DATABASE_URL=postgresql://postgres:password@postgres:5432/sales_platform" > backend/.env
echo "NODE_ENV=production" >> backend/.env
echo "PORT=3001" >> backend/.env

# Levantar servicios
docker-compose up -d

# Aplicar esquema y poblar datos
docker-compose exec backend npx prisma db push
docker-compose exec backend npm run seed
```

## Para Xata Cloud
```bash
# Configurar para Xata
echo "DATABASE_URL=postgresql://dbu6or:xau_TPRvEtl5dBXDs8qKIjMdwvOo6HlDxhx3@us-east-1.sql.xata.sh/sales-demo-db:main?sslmode=require" > backend/.env
echo "NODE_ENV=production" >> backend/.env
echo "PORT=3001" >> backend/.env

# Aplicar esquema y poblar datos
cd backend
npx prisma db push
npm run seed
```

## URLs de Acceso
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health

## Comandos Útiles
```bash
# Ver logs
docker-compose logs -f

# Reiniciar servicios
docker-compose restart

# Detener servicios
docker-compose down

# Ver estado
docker-compose ps
```
