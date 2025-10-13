@echo off
echo 🚀 Desplegando backend en Railway...

REM Verificar que estamos en el directorio correcto
if not exist "backend\package.json" (
    echo ❌ Error: Ejecuta este script desde la raíz del proyecto
    exit /b 1
)

REM Verificar que existen los archivos de configuración necesarios
if not exist "railway.json" (
    echo ❌ Error: railway.json no encontrado
    exit /b 1
)

if not exist "start.bat" (
    echo ❌ Error: start.bat no encontrado
    exit /b 1
)

REM Instalar Railway CLI si no está instalado
where railway >nul 2>nul
if %errorlevel% neq 0 (
    echo 📦 Instalando Railway CLI...
    npm install -g @railway/cli
)

REM Login en Railway
echo 🔐 Iniciando sesión en Railway...
railway login

REM Link al proyecto (esto creará un nuevo proyecto si no existe)
echo 🔗 Conectando al proyecto Railway...
railway link

REM Configurar variables de entorno básicas
echo ⚙️ Configurando variables de entorno...
railway variables set NODE_ENV=production
railway variables set PORT=3001

REM Desplegar
echo 🚀 Desplegando aplicación...
railway up

REM Ejecutar migraciones
echo 🗄️ Ejecutando migraciones de base de datos...
railway run --service backend npx prisma db push

REM Poblar datos iniciales
echo 🌱 Poblando códigos de descuento...
railway run --service backend npm run seed

echo ✅ Despliegue completado!
echo 🌐 URL: https://tu-proyecto.railway.app
echo 🔍 Health Check: https://tu-proyecto.railway.app/health
echo 📊 API: https://tu-proyecto.railway.app/api/products
