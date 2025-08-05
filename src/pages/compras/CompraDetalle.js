/**
 * Página de detalle de compra
 * 
 * Muestra información detallada de una compra y permite
 * cambiar su estado.
 * 
 * @module pages/compras/DetalleCompra
 * @requires react, react-router-dom, ../../services/compras.service
 * @related_files ./Compras.js
 */

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// Servicios
import comprasService from '../../services/compras.service';

// Componentes
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Spinner from '../../components/common/Spinner';
import ConfirmDialog from '../../components/common/ConfirmDialog';

// Iconos
import { 
  FaShoppingCart, FaArrowLeft, FaCheck, FaTimes,
  FaUserTie, FaCalendarAlt, FaInfoCircle, FaBoxOpen,
  FaFileAlt, FaPhone, FaEnvelope
} from 'react-icons/fa';

/**
 * Componente de página para detalle de compra
 * @returns {JSX.Element} Componente DetalleCompra
 */
const DetalleCompra = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Estado
  const [compra, setCompra] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accion, setAccion] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  
  /**
   * Carga los datos de la compra
   */
  useEffect(() => {
    const cargarCompra = async () => {
      try {
        const data = await comprasService.obtenerPorId(id);
        setCompra(data);
      } catch (error) {
        console.error('Error al cargar compra:', error);
        toast.error('Error al cargar los datos de la compra');
        navigate('/compras');
      } finally {
        setLoading(false);
      }
    };
    
    cargarCompra();
  }, [id, navigate]);
  
  /**
   * Prepara la recepción de la compra
   */
  const prepararRecibirCompra = () => {
    setAccion('recibir');
    setShowConfirmDialog(true);
  };
  
  /**
   * Prepara la cancelación de la compra
   */
  const prepararCancelarCompra = () => {
    setAccion('cancelar');
    setShowConfirmDialog(true);
  };
  
  /**
   * Confirma la acción sobre la compra
   */
  const confirmarAccion = async () => {
    try {
      if (accion === 'recibir') {
        await comprasService.recibirCompra(id, {
          actualizar_precios: true
        });
        toast.success('Compra recibida correctamente');
      } else if (accion === 'cancelar') {
        await comprasService.cancelarCompra(id);
        toast.success('Compra cancelada correctamente');
      }
      
      // Recargar datos
      const compraActualizada = await comprasService.obtenerPorId(id);
      setCompra(compraActualizada);
    } catch (error) {
      console.error(`Error al ${accion} compra:`, error);
      
      if (error.response && error.response.data && error.response.data.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error(`Error al ${accion} la compra`);
      }
    } finally {
      setShowConfirmDialog(false);
      setAccion('');
    }
  };
  
  /**
   * Cancela la acción sobre la compra
   */
  const cancelarAccion = () => {
    setShowConfirmDialog(false);
    setAccion('');
  };
  
  /**
   * Formatea un valor numérico a 2 decimales
   * @param {number} valor - Valor a formatear
   * @returns {string} Valor formateado
   */
  const formatearNumero = (valor) => {
    return parseFloat(valor).toFixed(2);
  };
  
  // Si está cargando, mostrar spinner
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }
  
  // Si no se encontró la compra
  if (!compra) {
    return (
      <Card>
        <div className="text-center py-8">
          <FaShoppingCart className="mx-auto text-4xl text-gray-400 mb-2" />
          <h3 className="text-lg font-medium text-gray-700 mb-1">
            Compra no encontrada
          </h3>
          <p className="text-gray-500 mb-4">
            La compra que intentas ver no existe o ha sido eliminada.
          </p>
          <Button
            color="primary"
            onClick={() => navigate('/compras')}
            icon={<FaArrowLeft />}
          >
            Volver a Compras
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Compra #{compra.numero}
        </h1>
        
        <div className="flex space-x-2">
          <Button
            color="secondary"
            onClick={() => navigate('/compras')}
            icon={<FaArrowLeft />}
          >
            Volver
          </Button>
          
          {compra.estado === 'pendiente' && (
            <>
              <Button
                color="success"
                onClick={prepararRecibirCompra}
                icon={<FaCheck />}
              >
                Recibir
              </Button>
              
              <Button
                color="danger"
                onClick={prepararCancelarCompra}
                icon={<FaTimes />}
              >
                Cancelar
              </Button>
            </>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Panel izquierdo: Datos generales */}
        <div className="space-y-6">
          <Card
            title="Información General"
            icon={<FaInfoCircle />}
          >
            <div className="space-y-4">
              <div className="flex items-center">
                <FaCalendarAlt className="text-gray-500 mr-2" />
                <div>
                  <div className="text-sm text-gray-500">Fecha</div>
                  <div>{new Date(compra.fecha).toLocaleDateString()}</div>
                </div>
              </div>
              
              <div className="flex items-center">
                <FaUserTie className="text-gray-500 mr-2" />
                <div>
                  <div className="text-sm text-gray-500">Usuario</div>
                  <div>{compra.usuario_nombre} {compra.usuario_apellido}</div>
                </div>
              </div>
              
              <div>
                <div className="text-sm text-gray-500 mb-1">Estado</div>
                {compra.estado === 'pendiente' && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-600 inline-flex items-center">
                    <FaInfoCircle className="mr-1" />
                    Pendiente
                  </span>
                )}
                {compra.estado === 'recibida' && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-600 inline-flex items-center">
                    <FaCheck className="mr-1" />
                    Recibida
                  </span>
                )}
                {compra.estado === 'cancelada' && (
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-600 inline-flex items-center">
                    <FaTimes className="mr-1" />
                    Cancelada
                  </span>
                )}
              </div>
              
              {compra.fecha_recepcion && (
                <div className="flex items-center">
                  <FaCalendarAlt className="text-gray-500 mr-2" />
                  <div>
                    <div className="text-sm text-gray-500">Fecha de Recepción</div>
                    <div>{new Date(compra.fecha_recepcion).toLocaleDateString()}</div>
                  </div>
                </div>
              )}
              
              {compra.notas && (
                <div>
                  <div className="text-sm text-gray-500 mb-1">Notas</div>
                  <div className="bg-gray-50 p-2 rounded border border-gray-200 text-sm">
                    {compra.notas}
                  </div>
                </div>
              )}
            </div>
          </Card>
          
          <Card
            title="Proveedor"
            icon={<FaUserTie />}
          >
            <div className="space-y-4">
              <div className="font-medium text-gray-800">
                {compra.proveedor}
              </div>
              
              {compra.contacto && (
                <div className="text-sm">
                  Contacto: {compra.contacto}
                </div>
              )}
              
              {compra.telefono && (
                <div className="flex items-center text-sm">
                  <FaPhone className="text-gray-500 mr-2" />
                  {compra.telefono}
                </div>
              )}
              
              {compra.email && (
                <div className="flex items-center text-sm">
                  <FaEnvelope className="text-gray-500 mr-2" />
                  {compra.email}
                </div>
              )}
            </div>
          </Card>
          
          <Card
            title="Resumen"
            icon={<FaFileAlt />}
          >
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal:</span>
                <span>${formatearNumero(compra.subtotal)}</span>
              </div>
              
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Impuestos:</span>
                <span>${formatearNumero(compra.impuestos)}</span>
              </div>
              
              <div className="flex justify-between font-medium text-lg border-t pt-2">
                <span>Total:</span>
                <span className="text-indigo-600">${formatearNumero(compra.total)}</span>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Panel derecho: Detalles */}
        <Card
          title="Productos"
          icon={<FaBoxOpen />}
          className="lg:col-span-2"
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Producto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cantidad
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Precio Unit.
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {compra.detalles.map((detalle, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-800">
                        {detalle.producto_nombre}
                      </div>
                      <div className="text-sm text-gray-500">
                        Código: {detalle.producto_codigo}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {detalle.cantidad}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      ${formatearNumero(detalle.precio_unitario)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium">
                      ${formatearNumero(detalle.precio_total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
      
      {/* Diálogo de confirmación */}
      <ConfirmDialog
        isOpen={showConfirmDialog}
        title={accion === 'recibir' ? 'Recibir Compra' : 'Cancelar Compra'}
        message={
          accion === 'recibir'
            ? `¿Estás seguro de marcar la compra ${compra.numero} como recibida? Esta acción actualizará el inventario.`
            : `¿Estás seguro de cancelar la compra ${compra.numero}? Esta acción no se puede deshacer.`
        }
        confirmText={accion === 'recibir' ? 'Recibir' : 'Cancelar'}
        cancelText="Volver"
        onConfirm={confirmarAccion}
        onCancel={cancelarAccion}
      />
    </div>
  );
};

export default DetalleCompra;