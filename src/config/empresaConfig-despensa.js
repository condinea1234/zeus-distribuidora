// src/config/empresaConfig-despensa.js
// Configuración específica para NUEVO SISTEMA DE DESPENSA

export const EMPRESA_CONFIG = {
  // Información de la empresa
  nombre: 'NUEVO SISTEMA DE DESPENSA',
  id: 'la-fabrica-1',
  
  // Módulos activos (true = activo, false = oculto)
  modulos: {
    // CORE - Siempre activos
    dashboard: true,
    productos: true,
    ventas: true,
    clientes: true,
    stock: true,
    usuarios: true,
    
    // OPCIONALES - Configura según la empresa
    compras: true,        // Sistema de compras y proveedores
    produccion: true,     // Materias primas y recetas
    vehiculos: false,     // Control de flota
    reportes: true,       // Reportes avanzados
    promociones: true,    // Sistema de promociones
    finanzas: true,       // Caja y gastos
    devoluciones: true,   // Gestión de devoluciones
    auditoria: true,      // Logs de auditoría
    transferencias: true, // Transferencias entre sucursales
    listas_precios: true  // Múltiples listas de precios
  },
  
  // Configuraciones adicionales
  configuraciones: {
    manejaMultiplesSucursales: true,
    requiereAprobacionCompras: true,
    permiteVentasCredito: true,
    diasCreditoDefault: 30,
    permiteDescuentos: true,
    descuentoMaximo: 25, // porcentaje
    manejaInventarioNegativo: true,
    requiereClienteEnVenta: false
  },
  
  // Personalización visual
  tema: {
    colorPrimario: 'green',
    mostrarLogoSidebar: true,
    nombreCorto: 'DESPENSA'
  }
}; 