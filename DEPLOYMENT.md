# Guía de Despliegue en la Nube

## Arquitectura de Despliegue
- **Frontend**: Vercel (Next.js)
- **Backend**: Railway (Node.js + Express)
- **Base de Datos**: Xata Cloud (PostgreSQL)

## Paso 1: Desplegar Backend en Railway

### 1.1 Crear cuenta en Railway
1. Ve a [railway.app](https://railway.app)
2. Conecta tu cuenta de GitHub
3. Haz clic en "New Project"

### 1.2 Conectar repositorio
1. Selecciona "Deploy from GitHub repo"
2. Conecta tu repositorio
3. Selecciona la carpeta `backend`

### 1.3 Configurar variables de entorno
En Railway, ve a Variables y agrega:
```
DATABASE_URL=postgresql://dbu6or:xau_TPRvEtl5dBXDs8qKIjMdwvOo6HlDxhx3@us-east-1.sql.xata.sh/sales-demo-db:main?sslmode=require
NODE_ENV=production
PORT=3001
```

### 1.4 Desplegar
1. Railway detectará automáticamente que es un proyecto Node.js
2. Instalará dependencias con `npm install`
3. Ejecutará `npm start`
4. Obtendrás una URL como: `https://tu-proyecto.railway.app`

### 1.5 Aplicar esquema de base de datos
En Railway, abre la terminal y ejecuta:
```bash
npx prisma db push
npm run seed
```

## Paso 2: Desplegar Frontend en Vercel

### 2.1 Crear cuenta en Vercel
1. Ve a [vercel.com](https://vercel.com)
2. Conecta tu cuenta de GitHub
3. Haz clic en "New Project"

### 2.2 Importar proyecto
1. Selecciona tu repositorio
2. Configura el proyecto:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

### 2.3 Configurar variables de entorno
En Vercel, ve a Settings > Environment Variables y agrega:
```
NEXT_PUBLIC_API_URL=https://tu-proyecto.railway.app/api
```

### 2.4 Desplegar
1. Haz clic en "Deploy"
2. Vercel construirá y desplegará automáticamente
3. Obtendrás una URL como: `https://tu-proyecto.vercel.app`

## Paso 3: Configurar CORS

### 3.1 Actualizar CORS en el backend
En `backend/src/molecules/middleware/CommonMiddleware.js`:
```javascript
static cors() {
  return (req, res, next) => {
    res.header('Access-Control-Allow-Origin', process.env.FRONTEND_URL || 'https://tu-proyecto.vercel.app');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    
    if (req.method === 'OPTIONS') {
      res.sendStatus(200);
    } else {
      next();
    }
  };
}
```

### 3.2 Agregar variable de entorno en Railway
```
FRONTEND_URL=https://tu-proyecto.vercel.app
```

## Paso 4: Verificar Despliegue

### 4.1 Probar Backend
```bash
curl https://tu-proyecto.railway.app/health
```

### 4.2 Probar Frontend
1. Ve a `https://tu-proyecto.vercel.app`
2. Verifica que carguen los productos
3. Prueba agregar al carrito
4. Prueba aplicar códigos de descuento
5. Prueba crear un pedido

## URLs Finales
- **Frontend**: `https://tu-proyecto.vercel.app`
- **Backend**: `https://tu-proyecto.railway.app/api`
- **Health Check**: `https://tu-proyecto.railway.app/health`

## Comandos Útiles

### Railway
```bash
# Ver logs
railway logs

# Conectar a la base de datos
railway connect

# Ejecutar comandos
railway run npx prisma db push
```

### Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar desde local
vercel

# Ver logs
vercel logs
```

## Troubleshooting

### Error de CORS
- Verificar que `FRONTEND_URL` esté configurado en Railway
- Verificar que `NEXT_PUBLIC_API_URL` esté configurado en Vercel

### Error de Base de Datos
- Verificar que `DATABASE_URL` esté configurado correctamente
- Ejecutar `npx prisma db push` en Railway

### Error de Build
- Verificar que todas las dependencias estén en `package.json`
- Verificar que no haya errores de TypeScript

