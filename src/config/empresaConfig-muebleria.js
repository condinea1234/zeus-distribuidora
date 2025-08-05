// src/config/empresaConfig-muebleria.js
// Configuración específica para MUEBLERÍA POSADAS

export const EMPRESA_CONFIG = {
  // Información de la empresa
  nombre: 'MUEBLERÍA POSADAS',
  id: 'muebleriaposadas-01',
  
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
    vehiculos: false,     // Control de flota
    reportes: true,       // Reportes avanzados
    promociones: false,   // Sistema de promociones
    finanzas: true,       // Caja y gastos
    devoluciones: false,  // Gestión de devoluciones
    auditoria: false,     // Logs de auditoría
    transferencias: true, // Transferencias entre sucursales
    listas_precios: false // Múltiples listas de precios
  },
  
  // Configuraciones adicionales
  configuraciones: {
    manejaMultiplesSucursales: true,
    requiereAprobacionCompras: false,
    permiteVentasCredito: true,
    diasCreditoDefault: 30,
    permiteDescuentos: true,
    descuentoMaximo: 15, // porcentaje
    manejaInventarioNegativo: false,
    requiereClienteEnVenta: false
  },
  
  // Personalización visual
  tema: {
    colorPrimario: 'indigo',
    mostrarLogoSidebar: true,
    nombreCorto: 'MUEBLERÍA'
  }
}; 