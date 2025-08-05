/**
 * Componente para editar ventas
 * 
 * Permite editar una venta existente, modificando productos, cantidades y precios
 * 
 * @module components/modules/ventas/EditarVentaDialog
 * @requires react, react-toastify, ../../common/*
 */

import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { FaEdit, FaPlus, FaTrash, FaSave, FaTimes } from 'react-icons/fa';

// Componentes
import Button from '../../common/Button';
import Modal from '../../common/Modal';
import SearchBar from '../../common/SearchBar';
import Table from '../../common/Table';

// Servicios
import ventasService from '../../../services/ventas.service';
import productosService from '../../../services/productos.service';

const EditarVentaDialog = ({ 
  isOpen, 
  onClose, 
  venta, 
  onVentaEditada 
}) => {
  const [productos, setProductos] = useState([]);
  const [productosDisponibles, setProductosDisponibles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showProductos, setShowProductos] = useState(false);

  // Cargar productos de la venta
  useEffect(() => {
    if (venta && isOpen) {
      setProductos(venta.productos || []);
    }
  }, [venta, isOpen]);

  // Cargar productos disponibles
  const cargarProductosDisponibles = async () => {
    try {
      setLoading(true);
      const data = await productosService.obtenerTodos();
      setProductosDisponibles(data);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      toast.error('Error al cargar productos');
    } finally {
      setLoading(false);
    }
  };

  // Agregar producto a la venta
  const agregarProducto = (producto) => {
    const productoExistente = productos.find(p => p.id === producto.id);
    
    if (productoExistente) {
      // Incrementar cantidad
      setProductos(productos.map(p => 
        p.id === producto.id 
          ? { ...p, cantidad: p.cantidad + 1, subtotal: (p.cantidad + 1) * p.precio }
          : p
      ));
    } else {
      // Agregar nuevo producto
      const nuevoProducto = {
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precioVenta || producto.precio,
        cantidad: 1,
        subtotal: producto.precioVenta || producto.precio,
        stock: producto.stock
      };
      setProductos([...productos, nuevoProducto]);
    }
    
    setShowProductos(false);
    setSearchTerm('');
  };

  // Actualizar cantidad de producto
  const actualizarCantidad = (productoId, nuevaCantidad) => {
    if (nuevaCantidad <= 0) {
      eliminarProducto(productoId);
      return;
    }

    setProductos(productos.map(p => {
      if (p.id === productoId) {
        return {
          ...p,
          cantidad: nuevaCantidad,
          subtotal: nuevaCantidad * p.precio
        };
      }
      return p;
    }));
  };

  // Eliminar producto de la venta
  const eliminarProducto = (productoId) => {
    setProductos(productos.filter(p => p.id !== productoId));
  };

  // Calcular total
  const calcularTotal = () => {
    return productos.reduce((total, producto) => total + producto.subtotal, 0);
  };

  // Guardar cambios
  const guardarCambios = async () => {
    if (productos.length === 0) {
      toast.error('La venta debe tener al menos un producto');
      return;
    }

    try {
      setLoading(true);
      
      // Formatear los datos según lo que espera el backend
      const ventaActualizada = {
        venta: {
          ...venta,
          total: calcularTotal(),
          fecha_modificacion: new Date().toISOString()
        },
        detalles: productos.map(producto => ({
          producto_id: producto.id,
          cantidad: producto.cantidad,
          precio_unitario: producto.precio_unitario || producto.precio_venta,
          descuento: producto.descuento || 0,
          sucursal_id: venta.sucursal_id || null
        }))
      };

      await ventasService.actualizarVenta(venta.id, ventaActualizada);
      
      toast.success('Venta actualizada correctamente');
      onVentaEditada(venta.id, ventaActualizada.venta);
      handleClose();
      
    } catch (error) {
      console.error('Error al actualizar venta:', error);
      toast.error(error.response?.data?.message || 'Error al actualizar la venta');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setProductos([]);
    setProductosDisponibles([]);
    setSearchTerm('');
    setShowProductos(false);
    setLoading(false);
    onClose();
  };

  const formatearMoneda = (valor) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(valor);
  };

  // Filtrar productos por búsqueda
  const productosFiltrados = productosDisponibles.filter(producto =>
    producto.nombre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    producto.codigo?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Editar Venta"
      size="xl"
    >
      <div className="space-y-4">
        {/* Información de la venta */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-2">
            Venta #{venta?.numero} - {venta?.cliente?.nombre}
          </h3>
          <div className="text-sm text-gray-600">
            Fecha original: {new Date(venta?.fecha).toLocaleDateString()}
          </div>
        </div>

        {/* Agregar productos */}
        <div className="border rounded-lg p-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-medium">Productos</h4>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setShowProductos(!showProductos);
                if (!showProductos) {
                  cargarProductosDisponibles();
                }
              }}
            >
              <FaPlus className="mr-2" />
              Agregar Producto
            </Button>
          </div>

          {/* Búsqueda de productos */}
          {showProductos && (
            <div className="mb-4">
              <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
                placeholder="Buscar productos..."
                className="mb-2"
              />
              
              {productosFiltrados.length > 0 && (
                <div className="max-h-40 overflow-y-auto border rounded">
                  {productosFiltrados.map(producto => (
                    <div
                      key={producto.id}
                      className="p-2 hover:bg-gray-50 cursor-pointer border-b last:border-b-0"
                      onClick={() => agregarProducto(producto)}
                    >
                      <div className="flex justify-between">
                        <span className="font-medium">{producto.nombre}</span>
                        <span className="text-gray-600">
                          {formatearMoneda(producto.precioVenta || producto.precio)}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500">
                        Stock: {producto.stock} | Código: {producto.codigo}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Lista de productos de la venta */}
          {productos.length > 0 ? (
            <div className="space-y-2">
              {productos.map(producto => (
                <div key={producto.id} className="flex items-center justify-between p-3 border rounded">
                  <div className="flex-1">
                    <div className="font-medium">{producto.nombre}</div>
                    <div className="text-sm text-gray-600">
                      {formatearMoneda(producto.precio)} c/u
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      min="1"
                      value={producto.cantidad}
                      onChange={(e) => actualizarCantidad(producto.id, parseInt(e.target.value) || 0)}
                      className="w-16 px-2 py-1 border rounded text-center"
                    />
                    
                    <span className="font-medium min-w-[80px] text-right">
                      {formatearMoneda(producto.subtotal)}
                    </span>
                    
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => eliminarProducto(producto.id)}
                    >
                      <FaTrash />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-4">
              No hay productos en la venta
            </div>
          )}
        </div>

        {/* Total */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-lg font-bold text-blue-600">
              {formatearMoneda(calcularTotal())}
            </span>
          </div>
        </div>

        {/* Botones */}
        <div className="flex justify-end space-x-3 pt-4">
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={loading}
          >
            <FaTimes className="mr-2" />
            Cancelar
          </Button>
          
          <Button
            variant="primary"
            onClick={guardarCambios}
            loading={loading}
            disabled={productos.length === 0}
          >
            <FaSave className="mr-2" />
            Guardar Cambios
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default EditarVentaDialog; 