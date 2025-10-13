# Sales Platform - Plataforma de Ventas E-commerce

## Descripción del Proyecto

Plataforma web desarrollada para eventos de promociones empresariales que permite a los clientes navegar por productos, gestionar un carrito de compras, aplicar códigos de descuento y completar pedidos de manera intuitiva. 

El proyecto implementa una arquitectura moderna con separación clara entre frontend y backend, garantizando escalabilidad y mantenibilidad a largo plazo.

## Objetivos Cumplidos

### Funcionalidades Principales
- **Catálogo de productos** - Integración con FakeStore API para mostrar productos reales
- **Gestión de carrito** - Agregar, eliminar y modificar cantidades de productos
- **Sistema de descuentos** - Códigos promocionales con diferentes tipos de descuento
- **Proceso de checkout** - Formulario completo con validación de datos del cliente
- **Persistencia de datos** - Almacenamiento seguro de pedidos en PostgreSQL
- **Historial de compras** - Visualización de pedidos anteriores del cliente

### Requerimientos Técnicos Cumplidos
- **Arquitectura Molecular** - Estructura modular y escalable en ambos extremos
- **Buenas Prácticas** - Código limpio, normalización de datos y medidas de seguridad
- **SSR Frontend** - Next.js con Server-Side Rendering para mejor SEO y rendimiento
- **API Externa** - Integración robusta con FakeStore API
- **Base de Datos** - PostgreSQL con Prisma ORM para gestión eficiente de datos
- **Dockerización** - Contenedores optimizados para desarrollo y producción
- **Sistema de Descuentos** - PROD01 (10% general) y SERVI01 (15% electrónicos)

## Arquitectura del Sistema

### Stack Tecnológico
- **Frontend**: Next.js 15.5.4 + TypeScript + Tailwind CSS + Framer Motion
- **Backend**: Node.js 18 + Express + Prisma ORM 6.17.1
- **Base de Datos**: PostgreSQL (Railway Cloud)
- **API Externa**: FakeStore API (https://fakestoreapi.com)
- **Contenedores**: Docker + Docker Compose
- **Despliegue**: Vercel (Frontend) + Railway (Backend)
- **Gestión de Estado**: React Context + Local Storage
- **Validación**: Zod (Frontend) + Express Validator (Backend)

### Arquitectura Molecular Implementada

#### Frontend
```
frontend/src/
├── components/
│   ├── atoms/           # Componentes básicos
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Loader.tsx
│   │   └── Portal.tsx
│   ├── molecules/       # Combinaciones de átomos
│   │   ├── ProductCard.tsx
│   │   ├── CartItemCard.tsx
│   │   ├── AddToCartModal.tsx
│   │   └── CheckoutModal.tsx
│   └── organisms/       # Sistemas completos
│       ├── ProductGrid.tsx
│       └── ShoppingCart.tsx
├── app/                 # Páginas Next.js
│   ├── page.tsx        # Página principal
│   ├── orders/         # Historial de pedidos
│   └── globals.css     # Estilos globales
└── lib/                # Utilidades
    ├── security.ts     # Validación y sanitización
    └── api-client.ts   # Cliente HTTP
```

#### Backend
```
backend/src/
├── atoms/               # Elementos básicos
│   ├── database/
│   │   └── prisma.js   # Configuración DB
│   ├── models/
│   │   └── index.js    # Modelos de datos
│   ├── utils/
│   │   ├── constants.js # Constantes
│   │   ├── helpers.js   # Funciones utilitarias
│   │   └── security.js  # Seguridad
│   └── index.js        # Exportaciones
├── molecules/          # Combinaciones de átomos
│   ├── services/       # Lógica de negocio
│   │   ├── ProductService.js
│   │   ├── CartService.js
│   │   ├── DiscountService.js
│   │   └── OrderService.js
│   ├── controllers/    # Manejo HTTP
│   │   ├── ProductController.js
│   │   ├── CartController.js
│   │   ├── DiscountController.js
│   │   └── OrderController.js
│   └── middleware/     # Middleware personalizado
│       ├── CartMiddleware.js
│       └── CommonMiddleware.js
└── organisms/          # Sistemas completos
    ├── routes/         # Definición de rutas
    │   ├── ProductRoutes.js
    │   ├── CartRoutes.js
    │   ├── DiscountRoutes.js
    │   ├── OrderRoutes.js
    │   └── CategoryRoutes.js
    ├── modules/
    │   └── ApiModule.js
    └── server.js       # Servidor principal
```

## Base de Datos y Normalización

### Esquema de Datos (Prisma)
```prisma
model DiscountCode {
  id          Int      @id @default(autoincrement())
  code        String   @unique
  type        String   // 'all', 'category', 'product'
  value       Int      // percentage discount
  description String?
  category    String?  // for category-specific discounts
  productIds  String?  // JSON array for product-specific discounts
  isActive    Boolean  @default(true)
  createdAt   DateTime @default(now())
}

model Order {
  id              Int      @id @default(autoincrement())
  customerName    String
  customerEmail   String
  customerPhone   String?
  customerAddress String?
  customerCity    String?
  customerZipCode String?
  totalAmount     Decimal  @db.Decimal(10, 2)
  discountCode    String?
  status          String   @default("pending")
  createdAt       DateTime @default(now())
  items           OrderItem[]
}

model OrderItem {
  id           Int      @id @default(autoincrement())
  orderId      Int
  productId    Int
  productTitle String
  price        Decimal  @db.Decimal(10, 2)
  quantity     Int
  imageUrl     String?
  createdAt    DateTime @default(now())
  order        Order    @relation(fields: [orderId], references: [id], onDelete: Cascade)
}
```

### Normalización Implementada
- **1NF**: Campos atómicos, claves primarias únicas
- **2NF**: Dependencias completas de claves primarias
- **3NF**: Eliminación de dependencias transitivas
- **Integridad Referencial**: Claves foráneas con cascada
- **Consistencia**: Validación y sanitización de datos

## Seguridad y Buenas Prácticas

### Medidas de Seguridad Implementadas
- **Input Sanitization**: Validación y limpieza de todos los inputs
- **Rate Limiting**: Límites de requests por IP y endpoint
- **Security Headers**: Headers de seguridad HTTP
- **CORS Configuration**: Configuración restrictiva de CORS
- **Data Validation**: Validación robusta en frontend y backend
- **SQL Injection Prevention**: Prisma ORM con queries parametrizadas

### Buenas Prácticas de Desarrollo
- **Clean Code**: Código limpio y mantenible
- **DRY Principle**: Eliminación de duplicación
- **KISS Principle**: Simplicidad en diseño
- **Error Handling**: Manejo centralizado de errores
- **Logging**: Sistema de logs estructurado
- **Type Safety**: TypeScript en frontend, validación en backend
- **Environment Variables**: Configuración por entorno
- **Graceful Shutdown**: Cierre elegante del servidor

## Instalación y Configuración

### Prerrequisitos
- Docker y Docker Compose
- Node.js 18+ (para desarrollo local)
- PostgreSQL (o usar Xata Cloud)

### Instalación con Docker (Recomendado)
```bash
# Clonar el repositorio
git clone <repository-url>
cd sales-platform

# Configurar variables de entorno
echo "DATABASE_URL=postgresql://usuario:password@host:puerto/db" > backend/.env

# Construir y ejecutar servicios
docker-compose up --build -d

# Aplicar migraciones
docker-compose exec backend npx prisma db push

# Poblar códigos de descuento
docker-compose exec backend npm run seed
```

### Desarrollo Local
```bash
# Backend
cd backend
npm install
echo "DATABASE_URL=postgresql://..." > .env
npx prisma db push
npx prisma generate
npm run seed
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

## API Endpoints

### Productos
- `GET /api/products` - Listar todos los productos
- `GET /api/products/:id` - Obtener producto específico
- `GET /api/products/category/:category` - Productos por categoría
- `GET /api/categories` - Listar categorías disponibles

### Carrito
- `GET /api/cart` - Obtener carrito actual
- `POST /api/cart/add` - Agregar producto al carrito
- `PUT /api/cart/:id` - Actualizar cantidad
- `DELETE /api/cart/:id` - Eliminar del carrito
- `DELETE /api/cart` - Limpiar carrito

### Descuentos
- `GET /api/discount-codes` - Listar códigos disponibles
- `POST /api/discount/apply` - Aplicar código de descuento

### Pedidos
- `GET /api/orders` - Listar pedidos
- `POST /api/orders` - Crear nuevo pedido

### Sistema
- `GET /health` - Estado del servidor

## Características del Frontend

### Diseño y UX
- **Estilo Minimalista**: Diseño limpio y profesional con enfoque en usabilidad
- **Responsive Design**: Adaptable a todos los dispositivos (móvil, tablet, desktop)
- **Animaciones Suaves**: Transiciones elegantes con Framer Motion
- **Estados de Carga**: Indicadores visuales para mejorar la experiencia del usuario
- **Modales Intuitivos**: Confirmaciones elegantes para acciones importantes
- **Notificaciones Toast**: Feedback inmediato y no intrusivo

### Funcionalidades Avanzadas
- **Búsqueda en Tiempo Real**: Filtrado instantáneo de productos mientras escribes
- **Filtros Múltiples**: Por categoría, precio y ordenamiento
- **Gestión de Estado**: Carrito persistente con sesiones únicas
- **Validación de Formularios**: Validación en tiempo real con mensajes claros
- **Navegación por Páginas**: Carrito como página separada para mejor UX

### Server-Side Rendering (SSR)
- **Carga Inicial Rápida**: Los productos se cargan en el servidor
- **Mejor SEO**: Contenido visible para motores de búsqueda
- **Experiencia Híbrida**: SSR para datos + CSR para interactividad
- **Cache Inteligente**: Revalidación automática cada hora
- **Arquitectura Modular**: Separación clara entre Server y Client Components

## 🔧 Scripts Disponibles

### Backend
```bash
npm run dev          # Servidor desarrollo
npm run start        # Servidor producción
npm run seed         # Poblar códigos descuento
```

### Frontend
```bash
npm run dev          # Servidor desarrollo
npm run build        # Build producción
npm run start        # Servidor producción
```

### Docker
```bash
docker-compose up --build -d    # Construir y ejecutar
docker-compose logs -f          # Ver logs
docker-compose down             # Detener servicios
docker-compose restart          # Reiniciar servicios
```

## URLs de Acceso

### Desarrollo Local
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health

### Producción (Vercel + Railway)
- **Frontend**: https://sales-platform-taupe.vercel.app/
- **Backend API**: https://sales-platform-production-e841.up.railway.app/api
- **Health Check**: https://sales-platform-production-e841.up.railway.app/health

### Estado del Proyecto
✅ **Completamente funcional** - Todas las funcionalidades implementadas y probadas
✅ **Desplegado en producción** - Frontend en Vercel, Backend en Railway
✅ **Base de datos configurada** - PostgreSQL con datos de prueba
✅ **SSR implementado** - Server-Side Rendering funcionando correctamente

## Métricas y Rendimiento

### Optimizaciones Implementadas
- **Lazy Loading**: Carga bajo demanda de componentes
- **Code Splitting**: División del código para mejor rendimiento
- **Image Optimization**: Optimización automática de imágenes
- **Caching**: Cache de productos y categorías
- **Database Indexing**: Índices optimizados en PostgreSQL

### Monitoreo
- **Health Checks**: Endpoints de estado del sistema
- **Request Logging**: Logs estructurados de requests
- **Error Tracking**: Captura y logging de errores
- **Performance Metrics**: Métricas de rendimiento

## Testing y Calidad

### Preparado para Testing
- **Arquitectura Testeable**: Separación de responsabilidades
- **Dependency Injection**: Inyección de dependencias
- **Pure Functions**: Funciones puras para testing unitario
- **Mockable Services**: Servicios fácilmente mockeables

### Calidad de Código
- **TypeScript**: Tipado estático en frontend
- **ESLint**: Linting de código JavaScript/TypeScript
- **Prettier**: Formateo consistente de código
- **Git Hooks**: Validación pre-commit

## Despliegue

### Dockerización Completa
- **Multi-stage Builds**: Builds optimizados por etapa
- **Environment Variables**: Configuración por entorno
- **Health Checks**: Verificación de salud de contenedores
- **Volume Mounts**: Persistencia de datos

### Preparado para Cloud
- **Stateless Design**: Diseño sin estado para escalabilidad
- **Environment Configuration**: Configuración por entorno
- **Database Migration**: Migraciones automáticas
- **Logging**: Logs estructurados para monitoreo

## 🚀 Guía de Despliegue en Producción

### Despliegue del Backend en Railway

#### 1. Preparación del Proyecto
```bash
# Asegúrate de tener los archivos de configuración necesarios
# - backend/Dockerfile.prod
# - backend/env.production
# - deploy-railway.sh (script automatizado)
```

#### 2. Configuración en Railway
1. **Crear cuenta en Railway**: https://railway.app
2. **Conectar repositorio**: Conecta tu repositorio de GitHub
3. **Crear nuevo proyecto**: Selecciona "Deploy from GitHub repo"
4. **Configurar servicio**: Selecciona la carpeta `backend/`

#### 3. Variables de Entorno en Railway
Configura las siguientes variables en el dashboard de Railway:

```env
# Base de datos (usa Railway PostgreSQL o Xata)
DATABASE_URL=postgresql://usuario:password@host:puerto/db

# Configuración del servidor
NODE_ENV=production
PORT=3001

# CORS (reemplaza con tu dominio de Vercel)
CORS_ORIGIN=https://tu-proyecto.vercel.app

# Configuración adicional
API_BASE_URL=https://fakestoreapi.com
```

#### 4. Despliegue Automático
```bash
# Usar el script automatizado
./deploy-railway.sh

# O manualmente:
cd backend
railway login
railway link
railway up
```

#### 5. Configurar Base de Datos
```bash
# Ejecutar migraciones
railway run npx prisma db push

# Poblar códigos de descuento
railway run npm run seed
```

#### 6. Verificar Despliegue
- **Health Check**: `https://tu-proyecto.railway.app/health`
- **API Endpoints**: `https://tu-proyecto.railway.app/api/products`

### Despliegue del Frontend en Vercel

#### 1. Preparación del Proyecto
```bash
# Asegúrate de tener los archivos necesarios
# - frontend/vercel.json
# - frontend/env.production
# - frontend/next.config.ts
```

#### 2. Configuración en Vercel
1. **Crear cuenta en Vercel**: https://vercel.com
2. **Conectar repositorio**: Importa tu proyecto desde GitHub
3. **Configurar proyecto**: 
   - Framework Preset: `Next.js`
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `.next`

#### 3. Variables de Entorno en Vercel
Configura las siguientes variables en el dashboard de Vercel:

```env
# URL del backend (reemplaza con tu URL de Railway)
NEXT_PUBLIC_API_URL=https://tu-proyecto.railway.app/api

# Configuración adicional
NEXT_PUBLIC_APP_NAME=Sales Platform
NEXT_PUBLIC_APP_VERSION=1.0.0
```

#### 4. Configuración de Dominio Personalizado (Opcional)
1. Ve a **Settings** → **Domains**
2. Agrega tu dominio personalizado
3. Configura los registros DNS según las instrucciones

#### 5. Despliegue Automático
```bash
# Vercel CLI (opcional)
npm i -g vercel
cd frontend
vercel --prod
```

#### 6. Verificar Despliegue
- **Frontend**: `https://tu-proyecto.vercel.app`
- **Funcionalidad**: Verifica que el carrito y pedidos funcionen correctamente

### 🔧 Scripts de Despliegue Automatizado

#### Script para Railway (deploy-railway.sh)
```bash
#!/bin/bash
echo "Desplegando backend en Railway..."

# Verificar que estamos en el directorio correcto
if [ ! -f "backend/package.json" ]; then
    echo "Error: Ejecuta este script desde la raíz del proyecto"
    exit 1
fi

# Instalar Railway CLI si no está instalado
if ! command -v railway &> /dev/null; then
    echo "Instalando Railway CLI..."
    npm install -g @railway/cli
fi

# Login en Railway
echo "Iniciando sesión en Railway..."
railway login

# Link al proyecto
echo "Conectando al proyecto Railway..."
railway link

# Desplegar
echo "Desplegando aplicación..."
railway up

# Ejecutar migraciones
echo "Ejecutando migraciones de base de datos..."
railway run npx prisma db push

# Poblar datos iniciales
echo "Poblando códigos de descuento..."
railway run npm run seed

echo "Despliegue completado!"
echo "URL: https://tu-proyecto.railway.app"
```

#### Script para Vercel (deploy-vercel.sh)
```bash
#!/bin/bash
echo "Desplegando frontend en Vercel..."

# Verificar que estamos en el directorio correcto
if [ ! -f "frontend/package.json" ]; then
    echo "Error: Ejecuta este script desde la raíz del proyecto"
    exit 1
fi

# Instalar Vercel CLI si no está instalado
if ! command -v vercel &> /dev/null; then
    echo "Instalando Vercel CLI..."
    npm install -g vercel
fi

# Login en Vercel
echo "Iniciando sesión en Vercel..."
vercel login

# Desplegar
echo "Desplegando aplicación..."
cd frontend
vercel --prod

echo "Despliegue completado!"
echo "URL: https://tu-proyecto.vercel.app"
```


#### Comandos de Verificación
```bash
# Verificar backend
curl https://tu-proyecto.railway.app/health
curl https://tu-proyecto.railway.app/api/products

# Verificar frontend
curl https://tu-proyecto.vercel.app
```

### 🛠️ Troubleshooting

#### Problemas Comunes

**1. Error de CORS**
```bash
# Verificar que CORS_ORIGIN esté configurado correctamente
# En Railway: CORS_ORIGIN=https://tu-proyecto.vercel.app
```

**2. Error de Base de Datos**
```bash
# Verificar conexión a la base de datos
railway run npx prisma db push
railway run npx prisma generate
```

**3. Error de Build en Vercel**
```bash
# Verificar que todas las dependencias estén en package.json
cd frontend
npm install
npm run build
```

**4. Variables de Entorno**
- Verificar que todas las variables estén configuradas en ambos servicios
- Asegurarse de que las URLs sean correctas y accesibles

### 📊 Monitoreo y Logs

#### Railway Logs
```bash
# Ver logs en tiempo real
railway logs

# Ver logs específicos
railway logs --service backend
```

#### Vercel Analytics
- Activar Vercel Analytics en el dashboard
- Monitorear métricas de rendimiento
- Revisar errores en tiempo real

### 🔄 Actualizaciones Automáticas

#### Configuración de CI/CD
- **Railway**: Despliegue automático en push a `main`
- **Vercel**: Despliegue automático en push a `main`
- **Branch Protection**: Proteger la rama `main` con reviews requeridas

#### Flujo de Trabajo Recomendado
1. Desarrollo en ramas feature
2. Pull Request a `main`
3. Review y aprobación
4. Merge a `main`
5. Despliegue automático en ambos servicios

## Flujo de Usuario

### Experiencia de Compra
1. **Exploración**: El usuario navega por el catálogo de productos con filtros y búsqueda
2. **Selección**: Agrega productos al carrito con cantidades específicas
3. **Revisión**: Accede a la página del carrito para revisar y modificar productos
4. **Descuentos**: Aplica códigos promocionales para obtener descuentos
5. **Checkout**: Completa el formulario con datos personales y de envío
6. **Confirmación**: Recibe confirmación del pedido y puede ver el historial

### Códigos de Descuento Disponibles
- **PROD01**: 10% de descuento en todos los productos
- **SERVI01**: 15% de descuento en productos de electrónicos

## Checklist de Requerimientos

### ✅ Funcionalidades Principales
- [x] Catálogo de productos con integración a FakeStore API
- [x] Gestión completa del carrito (agregar, eliminar, modificar cantidades)
- [x] Sistema de códigos de descuento con validación
- [x] Proceso de checkout con formulario completo
- [x] Persistencia de pedidos en base de datos PostgreSQL
- [x] Historial de pedidos con detalles completos
- [x] Interfaz responsive y accesible

### ✅ Requerimientos Técnicos
- [x] Arquitectura molecular en Frontend y Backend
- [x] Buenas prácticas de desarrollo
- [x] Normalización de datos en BD
- [x] SSR en Frontend (Next.js)
- [x] Integración con FakeStore API
- [x] Sistema de códigos de descuento
- [x] Dockerización completa
- [x] Seguridad y validación

### ✅ Stack Tecnológico
- [x] Next.js (Frontend)
- [x] Node.js (Backend)
- [x] PostgreSQL (Base de datos)
- [x] Docker (Contenedores)

