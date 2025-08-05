# Zeus Distribuidora - Sistema de Gestión Integral

![Zeus Distribuidora](https://img.shields.io/badge/Zeus-Distribuidora-blue)
![React](https://img.shields.io/badge/React-18.0.0-blue)
![Firebase](https://img.shields.io/badge/Firebase-9.0.0-orange)
![Node.js](https://img.shields.io/badge/Node.js-16.0.0-green)

## 📋 Descripción

**Zeus Distribuidora** es un sistema de gestión integral desarrollado para distribuidoras que necesitan modernizar sus operaciones. El sistema incluye gestión de ventas, productos, clientes, stock, promociones inteligentes y reportes en tiempo real.

## ✨ Características Principales

### 🛒 Punto de Venta Avanzado
- **Búsqueda rápida** de productos por código o nombre
- **Carrito inteligente** con control de cantidades
- **Promociones automáticas** tipo N+M (ej: 10+3, 5+1)
- **Cálculo automático** de descuentos y totales
- **Múltiples métodos de pago**
- **Generación automática** de tickets de venta

### 📦 Gestión de Productos
- **Catálogo completo** con imágenes
- **Control de stock** por sucursal
- **Categorización** de productos
- **Códigos de barras** integrados
- **Alertas de stock bajo**

### 👥 Gestión de Clientes
- **Registro completo** de clientes
- **Categorización** por tipo
- **Historial de compras**
- **Búsqueda avanzada**

### 🎯 Sistema de Promociones N+M
- **Aplicación automática** de promociones
- **Cálculo inteligente** de descuentos
- **Control de stock** considerando unidades totales
- **Ejemplos**: 10+3, 5+1, 20+5

### 📊 Reportes y Análisis
- **Dashboard** con métricas en tiempo real
- **Reportes de ventas** por período
- **Análisis de stock** por sucursal
- **Exportación** de datos

### 🔧 Configuración Empresarial
- **Datos de empresa** personalizables
- **Gestión de sucursales**
- **Sistema de usuarios** y permisos
- **Configuración** de parámetros

## 🚀 Tecnologías Utilizadas

- **Frontend**: React.js 18.0.0
- **Backend**: Node.js con Firebase Functions
- **Base de Datos**: Firestore
- **Autenticación**: Firebase Auth
- **Hosting**: Firebase Hosting
- **Estilos**: Tailwind CSS
- **Estado**: React Hooks (useState, useEffect, useRef)

## 📦 Instalación

### Prerrequisitos
- Node.js 16.0.0 o superior
- npm o yarn
- Cuenta de Firebase

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/zeus-distribuidora.git
cd zeus-distribuidora
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar Firebase**
   - Crear proyecto en Firebase Console
   - Habilitar Firestore, Auth y Functions
   - Descargar `serviceAccountKey.json`
   - Configurar variables de entorno

4. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus credenciales de Firebase
```

5. **Ejecutar en desarrollo**
```bash
npm start
```

6. **Desplegar a Firebase**
```bash
npm run build
firebase deploy
```

## 🔧 Configuración

### Variables de Entorno
Crear archivo `.env` con las siguientes variables:

```env
REACT_APP_FIREBASE_API_KEY=tu_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=tu_proyecto_id
REACT_APP_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
REACT_APP_FIREBASE_APP_ID=tu_app_id
```

### Configuración de Firebase
1. Crear proyecto en [Firebase Console](https://console.firebase.google.com)
2. Habilitar servicios:
   - Authentication
   - Firestore Database
   - Cloud Functions
   - Hosting
3. Configurar reglas de seguridad
4. Desplegar funciones

## 📱 Uso del Sistema

### Acceso al Sistema
1. Abrir navegador web
2. Ir a la URL del sistema
3. Ingresar credenciales de usuario
4. Acceder al Dashboard principal

### Punto de Venta
1. **Buscar productos** por código o nombre
2. **Agregar al carrito** con cantidad deseada
3. **Verificar promociones** aplicadas automáticamente
4. **Seleccionar cliente** de la base de datos
5. **Procesar pago** con método preferido
6. **Generar ticket** de venta

### Gestión de Productos
1. **Acceder al catálogo** desde el menú principal
2. **Buscar productos** usando filtros
3. **Ver información** de stock por sucursal
4. **Editar productos** según necesidad

### Reportes
1. **Dashboard** muestra métricas principales
2. **Reportes de ventas** por período seleccionado
3. **Productos con stock bajo** con alertas
4. **Exportar datos** en diferentes formatos

## 🎯 Promociones N+M

El sistema maneja promociones tipo "comprar N, llevar M gratis":

### Ejemplos:
- **10+3**: Comprar 10 unidades, llevar 13 total (3 gratis)
- **5+1**: Comprar 5 unidades, llevar 6 total (1 gratis)
- **20+5**: Comprar 20 unidades, llevar 25 total (5 gratis)

### Cálculo Automático:
- **Descuento** = Unidades gratis × Precio unitario
- **Total a pagar** = Unidades pagadas × Precio unitario
- **Stock descontado** = Unidades totales (N+M)

## 🔒 Seguridad

- **Autenticación** con Firebase Auth
- **Reglas de Firestore** configuradas
- **Permisos por rol** y sucursal
- **Validación** de datos en tiempo real
- **Logs de auditoría** para transacciones

## 📊 Estructura del Proyecto

```
zeus-distribuidora/
├── src/
│   ├── components/     # Componentes reutilizables
│   ├── pages/         # Páginas principales
│   ├── services/      # Servicios de API
│   ├── config/        # Configuraciones
│   └── utils/         # Utilidades
├── functions/         # Firebase Functions
├── public/           # Archivos públicos
└── docs/            # Documentación
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear rama para nueva funcionalidad (`git checkout -b feature/nueva-funcionalidad`)
3. Commit cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

- **Email**: soporte@zeusdistribuidora.com
- **Documentación**: [Wiki del proyecto](link-a-wiki)
- **Issues**: [GitHub Issues](link-a-issues)

## 🚀 Roadmap

- [ ] App móvil nativa
- [ ] Integración con sistemas contables
- [ ] Módulo de facturación electrónica
- [ ] Dashboard avanzado con gráficos
- [ ] Integración con proveedores
- [ ] Sistema de notificaciones push

---

**Desarrollado con ❤️ para modernizar la gestión de distribuidoras**
