# 🚀 Sistema de Duplicación de Despensa

Este conjunto de scripts te permite duplicar completamente el sistema de despensa para crear nuevos sistemas independientes con su propia configuración de Firebase.

## 📋 Archivos Incluidos

- `crear-nuevo-sistema.js` - Script principal con interfaz interactiva
- `duplicar-sistema.js` - Script para duplicar la estructura del sistema
- `configurar-firebase.js` - Script para configurar Firebase en el nuevo sistema
- `README-DUPLICACION.md` - Este archivo de documentación

## 🎯 Características

### ✅ Funcionalidades Principales

- **Duplicación completa del sistema**: Copia toda la estructura del proyecto
- **Configuración automática de Firebase**: Actualiza credenciales y configuraciones
- **Interfaz interactiva**: Menú fácil de usar con opciones claras
- **Validación de datos**: Verifica nombres válidos y configuraciones correctas
- **Archivos de configuración**: Genera archivos específicos para el nuevo sistema
- **Reglas de seguridad**: Crea reglas básicas de Firestore y Storage
- **Documentación automática**: Genera README específico para el nuevo sistema

### 🔧 Lo que se duplica

- **Frontend React**: Todo el código fuente en `src/`
- **Backend Cloud Functions**: Funciones en `functions/`
- **Configuración Firebase**: Archivos de configuración
- **Assets y recursos**: Imágenes, estilos, etc.
- **Documentación**: README y archivos de configuración

### ❌ Lo que NO se duplica

- `node_modules/` - Dependencias (se instalan después)
- `.git/` - Control de versiones
- `.firebase/` - Cache de Firebase
- `build/` - Archivos compilados
- Archivos de entorno (`.env`)

## 🚀 Uso Rápido

### Opción 1: Script Principal (Recomendado)

```bash
# Ejecutar el script principal
node crear-nuevo-sistema.js
```

Sigue las instrucciones en pantalla para:
1. Seleccionar el tipo de duplicación
2. Ingresar el nombre del nuevo sistema
3. Configurar Firebase (opcional)

### Opción 2: Scripts Individuales

```bash
# Solo duplicar estructura
node duplicar-sistema.js mi-nueva-despensa

# Configurar Firebase en sistema existente
node configurar-firebase.js
```

## 📋 Opciones del Script Principal

### 1. Duplicar Sistema Completo
- Duplica toda la estructura del proyecto
- Actualiza configuraciones básicas
- Opción de configurar Firebase inmediatamente
- Crea archivos de documentación específicos

### 2. Solo Duplicar Estructura
- Copia solo los archivos del proyecto
- No modifica configuraciones
- Útil para configuraciones manuales

### 3. Solo Configurar Firebase
- Para sistemas ya duplicados
- Actualiza credenciales de Firebase
- Crea reglas de seguridad
- Genera estructura de Firestore

### 4. Ver Información del Sistema
- Muestra detalles del sistema actual
- Información de configuración
- Estructura de directorios

## 🔧 Configuración Manual

### Paso 1: Crear Proyecto Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto con el nombre deseado
3. Habilita los servicios:
   - Authentication
   - Firestore Database
   - Storage
   - Functions (si es necesario)

### Paso 2: Obtener Credenciales

1. Ve a Configuración del Proyecto > General
2. Copia las credenciales de configuración:
   - API Key
   - Auth Domain
   - Project ID
   - Storage Bucket
   - Messaging Sender ID
   - App ID
   - Measurement ID (opcional)

### Paso 3: Actualizar Configuración

```bash
# Navegar al nuevo sistema
cd mi-nueva-despensa

# Configurar Firebase
node configurar-firebase.js
```

### Paso 4: Instalar Dependencias

```bash
# Instalar dependencias del proyecto principal
npm install

# Instalar dependencias de las funciones
cd functions && npm install
```

### Paso 5: Desplegar

```bash
# Desplegar funciones
firebase deploy --only functions

# Desplegar hosting
firebase deploy --only hosting
```

## 📁 Estructura del Nuevo Sistema

```
mi-nueva-despensa/
├── src/                    # Frontend React
│   ├── components/         # Componentes reutilizables
│   ├── pages/             # Páginas de la aplicación
│   ├── services/          # Servicios de API
│   ├── firebase/          # Configuración de Firebase
│   └── ...
├── functions/             # Backend Cloud Functions
│   ├── routes/           # Rutas de la API
│   ├── index.js          # Punto de entrada
│   └── ...
├── public/               # Archivos estáticos
├── firebase.json         # Configuración Firebase
├── .firebaserc          # Proyecto Firebase
├── firestore.rules       # Reglas de Firestore
├── storage.rules         # Reglas de Storage
├── configuracion-nuevo-sistema.json  # Configuración específica
├── configurar-sistema.js # Script de configuración
└── README.md            # Documentación específica
```

## 🔒 Reglas de Seguridad

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Reglas básicas - ajustar según necesidades
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // Reglas específicas por colección
    match /usuarios/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 📊 Colecciones de Firestore

El sistema incluye las siguientes colecciones principales:

- `usuarios` - Gestión de usuarios
- `productos` - Catálogo de productos
- `categorias` - Categorías de productos
- `clientes` - Información de clientes
- `proveedores` - Proveedores
- `ventas` - Registro de ventas
- `compras` - Registro de compras
- `stock` - Control de inventario
- `sucursales` - Gestión de sucursales
- `configuracion` - Configuración del sistema

## 🛠️ Solución de Problemas

### Error: "El directorio ya existe"
- Elimina el directorio existente o usa un nombre diferente
- Verifica que no haya espacios en el nombre

### Error: "Configuración de Firebase incompleta"
- Asegúrate de copiar todas las credenciales de Firebase Console
- Verifica que no haya espacios extra en las credenciales

### Error: "No se pudo procesar archivo"
- Verifica permisos de escritura en el directorio
- Asegúrate de que el archivo no esté abierto en otro programa

### Error: "Firebase project not found"
- Verifica que el proyecto existe en Firebase Console
- Asegúrate de que tienes permisos en el proyecto

## 📞 Soporte

### Antes de reportar un problema:

1. Verifica que estás en el directorio correcto
2. Asegúrate de que tienes permisos de escritura
3. Verifica que Node.js está instalado correctamente
4. Revisa que las credenciales de Firebase son correctas

### Información útil para reportes:

- Versión de Node.js: `node --version`
- Sistema operativo
- Mensaje de error completo
- Pasos que llevaron al error

## 🔄 Actualizaciones

Para actualizar el sistema de duplicación:

1. Descarga la versión más reciente
2. Reemplaza los archivos de scripts
3. Ejecuta `node crear-nuevo-sistema.js` para verificar

## 📝 Notas Importantes

- **Backup**: Siempre haz una copia de seguridad antes de duplicar
- **Credenciales**: Nunca compartas las credenciales de Firebase
- **Reglas de seguridad**: Ajusta las reglas según tus necesidades específicas
- **Testing**: Prueba el nuevo sistema en un entorno de desarrollo antes de producción

## 🎉 ¡Listo!

Una vez completado el proceso, tendrás un sistema completamente independiente y funcional. ¡Disfruta de tu nuevo sistema de despensa! 