// src/hooks/useDocumentTitle.js
import { useEffect } from 'react';

/**
 * Hook personalizado para actualizar el título del documento
 * @param {string} title - Título a mostrar
 * @param {string} defaultTitle - Título por defecto si no se proporciona uno
 */
const useDocumentTitle = (title, defaultTitle = 'Sistema de Gestión') => {
  useEffect(() => {
    const newTitle = title ? `${title} - Sistema de Gestión` : defaultTitle;
    document.title = newTitle;
  }, [title, defaultTitle]);
};

export default useDocumentTitle; 