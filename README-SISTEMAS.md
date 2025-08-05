# 🚀 Sistema Multi-Empresa - Configuración Dinámica

Este sistema permite ejecutar diferentes configuraciones para distintas empresas usando el mismo código base.

## 📋 Sistemas Disponibles

### 1. 🏢 **SISTEMA ZEUS DISTRIBUIDORA**
- **ID:** `zeus-distribuidora`
- **Firebase Project:** `zeus-distribuidora`
- **Características:** Sistema completo con todos los módulos activos
- **Color:** Azul

### 2. 🏪 **MUEBLERÍA POSADAS**
- **ID:** `muebleriaposadas-01`
- **Firebase Project:** `muebleriaposadas-01`
- **Características:** Sistema básico para mueblería
- **Color:** Índigo

### 3. 🏭 **NUEVO SISTEMA DE DESPENSA**
- **ID:** `la-fabrica-1`
- **Firebase Project:** `la-fabrica-1`
- **Características:** Sistema para despensa con producción
- **Color:** Verde

## 🔧 Cómo Cambiar de Sistema

### Opción 1: Script Automático (Recomendado)

```bash
# Cambiar a Sistema Zeus
node scripts/cambiar-sistema.js zeus

# Cambiar a Mueblería Posadas
node scripts/cambiar-sistema.js muebleria

# Cambiar a Nuevo Sistema de Despensa
node scripts/cambiar-sistema.js despensa
```

### Opción 2: Variable de Entorno

```bash
# Para Sistema Zeus
REACT_APP_SISTEMA=zeus npm start

# Para Mueblería Posadas
REACT_APP_SISTEMA=muebleria npm start

# Para Nuevo Sistema de Despensa
REACT_APP_SISTEMA=despensa npm start
```

## 📁 Estructura de Archivos

```
src/
├── config/
│   ├── sistemaConfig.js           # Configuración dinámica principal
│   ├── empresaConfig.js           # Configuración actual (dinámica)
│   ├── empresaConfig-zeus.js      # Configuración Zeus
│   ├── empresaConfig-muebleria.js # Configuración Mueblería
│   └── empresaConfig-despensa.js  # Configuración Despensa
├── firebase/
│   ├── config.js                  # Configuración Firebase dinámica
│   ├── config-zeus.js            # Firebase Zeus
│   ├── config-muebleria.js       # Firebase Mueblería
│   └── config-despensa.js        # Firebase Despensa
└── ...
```

## 🔄 Configuración Dinámica

El sistema detecta automáticamente qué configuración usar basándose en:

1. **Variable de entorno:** `REACT_APP_SISTEMA`
2. **Valor por defecto:** `zeus`

### Funciones Disponibles

```javascript
import { 
  getSistemaNombre,    // Obtener nombre del sistema
  getSistemaId,        // Obtener ID del sistema
  getSistemaTitulo,    // Obtener título del sistema
  isSistemaZeus,       // Verificar si es Zeus
  isSistemaMuebleria,  // Verificar si es Mueblería
  isSistemaDespensa,   // Verificar si es Despensa
  moduloActivo,        // Verificar si un módulo está activo
  getConfiguracion     // Obtener configuración específica
} from './config/empresaConfig';
```

## 🎨 Personalización por Sistema

### Sistema Zeus (Azul)
- **Módulos:** Todos activos
- **Características:** Sistema completo
- **Descuento máximo:** 20%

### Mueblería Posadas (Índigo)
- **Módulos:** Básicos
- **Características:** Sistema simple
- **Descuento máximo:** 15%

### Nuevo Sistema de Despensa (Verde)
- **Módulos:** Con producción
- **Características:** Sistema para despensa
- **Descuento máximo:** 25%

## 🚀 Ejecutar el Sistema

```bash
# Instalar dependencias
npm install

# Cambiar a sistema deseado
node scripts/cambiar-sistema.js zeus

# Ejecutar
npm start
```

## 🔍 Verificar Configuración

El sistema mostrará en la consola del navegador:
```
🚀 Sistema activo: SISTEMA ZEUS DISTRIBUIDORA (zeus)
🔥 Firebase configurado para: SISTEMA ZEUS DISTRIBUIDORA (zeus-distribuidora)
🏢 Sistema configurado: SISTEMA ZEUS DISTRIBUIDORA (zeus-distribuidora)
```

## 📝 Notas Importantes

1. **Datos separados:** Cada sistema accede a su propio proyecto Firebase
2. **Configuración dinámica:** Los módulos se activan/desactivan según el sistema
3. **Compatibilidad:** El código es compatible con todos los sistemas
4. **Variables de entorno:** Se pueden usar para configuración adicional

## 🛠️ Troubleshooting

### Error: "Sistema no válido"
```bash
# Verificar sistemas disponibles
node scripts/cambiar-sistema.js
```

### Error: Firebase no conecta
```bash
# Verificar configuración
node scripts/cambiar-sistema.js zeus
npm start
```

### Error: Módulos no aparecen
- Verificar que el módulo esté activo en la configuración del sistema
- Revisar `empresaConfig-<sistema>.js` 