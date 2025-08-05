// src/config/empresaConfig-zeus.js
// Configuración específica para SISTEMA ZEUS DISTRIBUIDORA

export const EMPRESA_CONFIG = {
  // Información de la empresa
  nombre: 'SISTEMA ZEUS DISTRIBUIDORA',
  id: 'zeus-distribuidora',
  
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
    produccion: false,    // Materias primas y recetas
    vehiculos: true,      // Control de flota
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
    descuentoMaximo: 20, // porcentaje
    manejaInventarioNegativo: false,
    requiereClienteEnVenta: false
  },
  
  // Personalización visual
  tema: {
    colorPrimario: 'blue',
    mostrarLogoSidebar: true,
    nombreCorto: 'ZEUS'
  }
}; 