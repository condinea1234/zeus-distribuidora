// src/components/common/DocumentTitle.js
import React, { useEffect, useState } from 'react';
import useDocumentTitle from '../../hooks/useDocumentTitle';
import configuracionService from '../../services/configuracion.service';

/**
 * Componente que actualiza el título del documento dinámicamente
 * basado en la configuración de la empresa
 */
const DocumentTitle = () => {
  const [empresaNombre, setEmpresaNombre] = useState('');
  const [loading, setLoading] = useState(true);

  // Hook personalizado para actualizar el título
  useDocumentTitle(empresaNombre, 'Sistema de Gestión');

  useEffect(() => {
    const cargarConfiguracionEmpresa = async () => {
      try {
        setLoading(true);
        const configuracion = await configuracionService.obtener();
        
        if (configuracion && configuracion.nombre_fantasia) {
          setEmpresaNombre(configuracion.nombre_fantasia);
        } else if (configuracion && configuracion.razon_social) {
          setEmpresaNombre(configuracion.razon_social);
        } else {
          // Usar configuración por defecto desde empresaConfig.js
          setEmpresaNombre('MUEBLERÍA POSADAS');
        }
      } catch (error) {
        console.error('Error al cargar configuración de empresa:', error);
        // Usar configuración por defecto
        setEmpresaNombre('MUEBLERÍA POSADAS');
      } finally {
        setLoading(false);
      }
    };

    cargarConfiguracionEmpresa();
  }, []);

  // Este componente no renderiza nada, solo actualiza el título
  return null;
};

export default DocumentTitle; 