#!/bin/bash
echo "🚀 Desplegando backend en Railway..."

# Verificar que estamos en el directorio correcto
if [ ! -f "backend/package.json" ]; then
    echo "❌ Error: Ejecuta este script desde la raíz del proyecto"
    exit 1
fi

# Verificar que existen los archivos de configuración necesarios
if [ ! -f "railway.json" ]; then
    echo "❌ Error: railway.json no encontrado"
    exit 1
fi

if [ ! -f "start.sh" ]; then
    echo "❌ Error: start.sh no encontrado"
    exit 1
fi

# Instalar Railway CLI si no está instalado
if ! command -v railway &> /dev/null; then
    echo "📦 Instalando Railway CLI..."
    npm install -g @railway/cli
fi

# Login en Railway
echo "🔐 Iniciando sesión en Railway..."
railway login

# Link al proyecto (esto creará un nuevo proyecto si no existe)
echo "🔗 Conectando al proyecto Railway..."
railway link

# Configurar variables de entorno básicas
echo "⚙️ Configurando variables de entorno..."
railway variables set NODE_ENV=production
railway variables set PORT=3001

# Desplegar
echo "🚀 Desplegando aplicación..."
railway up

# Ejecutar migraciones
echo "🗄️ Ejecutando migraciones de base de datos..."
railway run --service backend npx prisma db push

# Poblar datos iniciales
echo "🌱 Poblando códigos de descuento..."
railway run --service backend npm run seed

echo "✅ Despliegue completado!"
echo "🌐 URL: https://tu-proyecto.railway.app"
echo "🔍 Health Check: https://tu-proyecto.railway.app/health"
echo "📊 API: https://tu-proyecto.railway.app/api/products"