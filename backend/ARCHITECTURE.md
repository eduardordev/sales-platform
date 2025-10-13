# Backend - Arquitectura Molecular

## Estructura de Arquitectura Molecular

El backend implementa una arquitectura molecular siguiendo los principios de Atomic Design:

```
backend/
├── src/
│   ├── atoms/
│   │   ├── database/
│   │   │   └── prisma.js
│   │   ├── models/
│   │   │   └── index.js
│   │   ├── utils/
│   │   │   ├── constants.js
│   │   │   └── helpers.js
│   │   └── index.js
│   │
│   ├── molecules/
│   │   ├── services/
│   │   │   ├── ProductService.js
│   │   │   ├── CartService.js
│   │   │   ├── DiscountService.js
│   │   │   └── OrderService.js
│   │   ├── controllers/
│   │   │   ├── ProductController.js
│   │   │   ├── CartController.js
│   │   │   ├── DiscountController.js
│   │   │   └── OrderController.js
│   │   ├── middleware/
│   │   │   ├── CartMiddleware.js
│   │   │   └── CommonMiddleware.js
│   │   └── index.js
│   │
│   ├── organisms/
│   │   ├── routes/
│   │   │   ├── ProductRoutes.js
│   │   │   ├── CartRoutes.js
│   │   │   ├── DiscountRoutes.js
│   │   │   ├── OrderRoutes.js
│   │   │   └── CategoryRoutes.js
│   │   ├── modules/
│   │   │   └── ApiModule.js
│   │   └── index.js
│   │
│   └── server.js
│
├── prisma/
├── package.json
└── .env
```

## Componentes por Nivel

### Átomos
- **Database**: Configuración de Prisma Client
- **Models**: Clases de datos
- **Utils**: Constantes, helpers y funciones utilitarias

### Moléculas
- **Services**: Lógica de negocio encapsulada
- **Controllers**: Manejo de requests HTTP
- **Middleware**: Funciones de procesamiento de requests

### Organismos
- **Routes**: Definición de endpoints REST
- **Modules**: Organización de rutas por funcionalidad

## Beneficios

### Separación de Responsabilidades
- Cada componente tiene una responsabilidad específica
- Fácil mantenimiento y testing
- Código más legible y organizado

### Reutilización
- Los átomos pueden ser reutilizados en diferentes moléculas
- Las moléculas pueden ser combinadas en diferentes organismos
- Reducción de duplicación de código

### Escalabilidad
- Fácil agregar nuevas funcionalidades
- Estructura clara para nuevos desarrolladores
- Patrones consistentes en todo el proyecto

### Testing
- Cada nivel puede ser testeado independientemente
- Mocks más fáciles de implementar
- Cobertura de código más granular

## Uso

### Iniciar el servidor:
```bash
npm run dev
```

### Endpoints disponibles:
- `GET /health` - Health check
- `GET /api/products` - Lista de productos
- `GET /api/products/:id` - Producto por ID
- `GET /api/products/category/:category` - Productos por categoría
- `GET /api/categories` - Lista de categorías
- `GET /api/cart` - Carrito actual
- `POST /api/cart/add` - Agregar al carrito
- `PUT /api/cart/:id` - Actualizar cantidad
- `DELETE /api/cart/:id` - Eliminar del carrito
- `DELETE /api/cart` - Limpiar carrito
- `GET /api/discount-codes` - Códigos de descuento
- `POST /api/discount/apply` - Aplicar descuento
- `GET /api/orders` - Lista de órdenes
- `POST /api/orders` - Crear orden

## Flujo de Datos

1. **Request** → Routes (Organisms)
2. **Routes** → Controllers (Molecules)
3. **Controllers** → Services (Molecules)
4. **Services** → Database/External APIs (Atoms)
5. **Response** ← Controllers ← Services ← Database
