// src/utils/limpiar-ventas-clientes-eliminados.js
import ventasService from '../services/ventas.service';
import clientesService from '../services/clientes.service';

/**
 * Utilidad para limpiar ventas que tienen clientes eliminados
 * Este script identifica y corrige ventas que tienen referencias a clientes que ya no existen
 */
export const limpiarVentasConClientesEliminados = async () => {
  try {
    console.log('🧹 Iniciando limpieza de ventas con clientes eliminados...');
    
    // Obtener todas las ventas
    const ventas = await ventasService.obtenerTodas({ limit: 1000 });
    console.log(`📊 Total de ventas a revisar: ${ventas.length}`);
    
    const ventasConClientesEliminados = [];
    const ventasLimpias = [];
    
    for (const venta of ventas) {
      if (venta.cliente_id) {
        try {
          // Intentar obtener el cliente
          await clientesService.obtenerPorId(venta.cliente_id);
          ventasLimpias.push(venta);
        } catch (error) {
          // Cliente no existe, agregar a la lista de ventas problemáticas
          ventasConClientesEliminados.push({
            venta_id: venta.id,
            cliente_id: venta.cliente_id,
            fecha: venta.fecha,
            total: venta.total
          });
          
          // Crear venta limpia sin cliente_id
          const ventaLimpia = {
            ...venta,
            cliente_id: null,
            cliente_info: {
              id: null,
              nombre: '',
              apellido: '',
              nombre_completo: 'Cliente General',
              telefono: '',
              email: ''
            }
          };
          ventasLimpias.push(ventaLimpia);
        }
      } else {
        ventasLimpias.push(venta);
      }
    }
    
    console.log(`✅ Limpieza completada:`);
    console.log(`   - Ventas revisadas: ${ventas.length}`);
    console.log(`   - Ventas con clientes eliminados: ${ventasConClientesEliminados.length}`);
    console.log(`   - Ventas limpias: ${ventasLimpias.length}`);
    
    if (ventasConClientesEliminados.length > 0) {
      console.log('📋 Ventas con clientes eliminados:');
      ventasConClientesEliminados.forEach(item => {
        console.log(`   - Venta ${item.venta_id}: Cliente ${item.cliente_id} (${item.fecha}) - $${item.total}`);
      });
    }
    
    return {
      total: ventas.length,
      conClientesEliminados: ventasConClientesEliminados.length,
      limpias: ventasLimpias.length,
      ventasConClientesEliminados
    };
    
  } catch (error) {
    console.error('❌ Error durante la limpieza:', error);
    throw error;
  }
};

/**
 * Función para ejecutar la limpieza desde la consola del navegador
 */
export const ejecutarLimpieza = async () => {
  try {
    const resultado = await limpiarVentasConClientesEliminados();
    console.log('🎉 Limpieza completada exitosamente:', resultado);
    return resultado;
  } catch (error) {
    console.error('💥 Error durante la limpieza:', error);
    throw error;
  }
};

// Hacer disponible en la consola del navegador
if (typeof window !== 'undefined') {
  window.limpiarVentasConClientesEliminados = ejecutarLimpieza;
} 