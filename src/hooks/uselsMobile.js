import { useState, useEffect } from 'react';

/**
 * Hook para detectar si el usuario está en un dispositivo móvil
 * @param {number} breakpoint - Ancho máximo para considerar móvil (default: 768)
 * @returns {boolean} true si es móvil
 */
const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= breakpoint);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= breakpoint);
    };

    // Escuchar cambios de tamaño
    window.addEventListener('resize', handleResize);
    
    // Verificar al montar
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [breakpoint]);

  return isMobile;
};

export default useIsMobile;

// Ejemplo de uso:
// const isMobile = useIsMobile();
// 
// return (
//   <div>
//     {isMobile ? <MobileView /> : <DesktopView />}
//   </div>
// );