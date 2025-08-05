// src/config/sistemaConfig.js - Configuración dinámica del sistema
import { EMPRESA_CONFIG as ZEUS_CONFIG } from './empresaConfig-zeus';
import { EMPRESA_CONFIG as MUEBLERIA_CONFIG } from './empresaConfig-muebleria';
import { EMPRESA_CONFIG as DESPENSA_CONFIG } from './empresaConfig-despensa';

// Configuración del sistema actual
// Cambiar esta variable para cambiar de sistema
const SISTEMA_ACTUAL = process.env.REACT_APP_SISTEMA || 'zeus'; // 'zeus', 'muebleria', 'despensa'

// Configuraciones de cada sistema
const CONFIGURACIONES = {
  zeus: {
    nombre: 'SISTEMA ZEUS DISTRIBUIDORA',
    id: 'zeus-distribuidora',
    firebaseConfig: 'config-zeus',
    empresaConfig: ZEUS_CONFIG,
    packageName: 'sistema-zeus-distribuidora',
    titulo: 'Sistema Zeus Distribuidora'
  },
  muebleria: {
    nombre: 'MUEBLERÍA POSADAS',
    id: 'muebleriaposadas-01',
    firebaseConfig: 'config-muebleria',
    empresaConfig: MUEBLERIA_CONFIG,
    packageName: 'muebleriaposadas-client',
    titulo: 'Mueblería Posadas'
  },
  despensa: {
    nombre: 'NUEVO SISTEMA DE DESPENSA',
    id: 'la-fabrica-1',
    firebaseConfig: 'config-despensa',
    empresaConfig: DESPENSA_CONFIG,
    packageName: 'nuevo-sistema-despensa',
    titulo: 'Nuevo Sistema de Despensa'
  }
};

// Obtener configuración del sistema actual
export const getSistemaConfig = () => {
  return CONFIGURACIONES[SISTEMA_ACTUAL] || CONFIGURACIONES.zeus;
};

// Obtener configuración de empresa del sistema actual
export const getEmpresaConfig = () => {
  return getSistemaConfig().empresaConfig;
};

// Obtener nombre del sistema actual
export const getSistemaNombre = () => {
  return getSistemaConfig().nombre;
};

// Obtener ID del sistema actual
export const getSistemaId = () => {
  return getSistemaConfig().id;
};

// Obtener título del sistema actual
export const getSistemaTitulo = () => {
  return getSistemaConfig().titulo;
};

// Verificar qué sistema está activo
export const isSistemaZeus = () => SISTEMA_ACTUAL === 'zeus';
export const isSistemaMuebleria = () => SISTEMA_ACTUAL === 'muebleria';
export const isSistemaDespensa = () => SISTEMA_ACTUAL === 'despensa';

// Función helper para verificar si un módulo está activo
export const moduloActivo = (modulo) => {
  const config = getEmpresaConfig();
  return config.modulos[modulo] === true;
};

// Función helper para obtener configuración
export const getConfiguracion = (key) => {
  const config = getEmpresaConfig();
  return config.configuraciones[key];
};

// Exportar configuración actual para compatibilidad
export const EMPRESA_CONFIG = getEmpresaConfig();

console.log(`🚀 Sistema activo: ${getSistemaNombre()} (${SISTEMA_ACTUAL})`); 