/**
 * Componente para generar y mostrar tickets de venta
 * Optimizado para impresora térmica Nictom IT03 80mm
 * 
 * @module components/modules/ventas/TicketVenta
 * @requires react, ../../services/configuracion.service
 */

import React, { useState, useRef, useEffect } from 'react';
import { FaPrint, FaDownload, FaReceipt, FaStore, FaFileAlt, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import configuracionService from '../../../services/configuracion.service';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * Componente de ticket de venta optimizado para Nictom IT03
 */
const TicketVenta = ({ venta, onClose }) => {
  const ticketTermicoRef = useRef();
  const ticketA4Ref = useRef();
  
  // Estado para configuración de empresa
  const [empresaConfig, setEmpresaConfig] = useState({
    razon_social: 'LA FABRICA',
    nombre_fantasia: 'LA FABRICA',
    slogan: '',
    cuit: '20-12345678-9',
    direccion_calle: '123 Calle Principal',
    direccion_localidad: 'Ciudad',
    direccion_provincia: 'Provincia',
    telefono_principal: '(123) 456-7890',
    email: 'info@lafabrica.com',
    logo_url: '',
    mostrar_logo: true
  });
  
  // Estado para formato seleccionado
  const [formatoSeleccionado, setFormatoSeleccionado] = useState('termico');
  const [cargandoConfig, setCargandoConfig] = useState(true);
  
  // Cargar configuración de empresa
  useEffect(() => {
    const cargarConfiguracion = async () => {
      try {
        const config = await configuracionService.obtener();
        if (config) {
          setEmpresaConfig(config);
        }
      } catch (error) {
        console.error('Error al cargar configuración:', error);
        toast.error('Error al cargar datos de empresa');
      } finally {
        setCargandoConfig(false);
      }
    };
    
    cargarConfiguracion();
  }, []);
  
  /**
   * Formatea un número como moneda
   * @param {number} valor - Valor a formatear
   * @returns {string} Valor formateado
   */
  const formatMoneda = (valor) => {
    return `$${parseFloat(valor || 0).toFixed(2)}`;
  };
  
  /**
   * Formatea fecha y hora
   */
  const formatFechaHora = (fecha) => {
    const date = new Date(fecha || new Date());
    return {
      fecha: date.toLocaleDateString('es-AR'),
      hora: date.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
    };
  };
  
  /**
   * Imprime el ticket directamente
   * Optimizado para Nictom IT03
   */
  const imprimirTicket = () => {
    const contenido = formatoSeleccionado === 'termico' 
      ? ticketTermicoRef.current 
      : ticketA4Ref.current;
      
    const ventanaImpresion = window.open('', '_blank');
    
    // Estilos optimizados para Nictom IT03
    const estilos = formatoSeleccionado === 'termico' ? `
      @page { 
        size: 80mm auto; 
        margin: 0;
      }
      @media print {
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          color-adjust: exact !important;
        }
      }
      body {
        font-family: 'Consolas', 'Courier New', monospace;
        font-size: 16px;
        font-weight: 800;
        line-height: 1.4;
        margin: 0;
        padding: 3mm;
        width: 74mm;
        background: white;
        color: #000000;
      }
      * { 
        font-weight: 800 !important; 
        color: #000000 !important;
      }
      .encabezado {
        text-align: center;
        margin-bottom: 10px;
        font-weight: 900;
      }
      .titulo-principal {
        font-size: 24px !important;
        font-weight: 900 !important;
        letter-spacing: 1px;
        margin: 5px 0;
        text-transform: uppercase;
      }
      .subtitulo {
        font-size: 14px;
        margin: 3px 0;
      }
      .separador {
        border: none;
        border-top: 3px solid #000;
        margin: 10px 0;
        height: 0;
      }
      .separador-doble {
        border: none;
        border-top: 5px double #000;
        margin: 10px 0;
        height: 0;
      }
      .seccion {
        margin: 10px 0;
      }
      .fila {
        display: flex;
        justify-content: space-between;
        margin: 5px 0;
      }
      .col-izq {
        font-weight: 800;
      }
      .col-der {
        font-weight: 900;
        text-align: right;
      }
      .tabla-productos {
        width: 100%;
        margin: 10px 0;
      }
      .tabla-productos td {
        padding: 5px 2px;
        font-weight: 800;
        vertical-align: top;
      }
      .producto-nombre {
        font-weight: 900 !important;
        font-size: 15px;
      }
      .producto-detalle {
        font-size: 14px;
        padding-left: 10px;
      }
      .producto-separador {
        border-bottom: 2px dashed #000;
        margin: 5px 0;
      }
      .total-seccion {
        background: #000;
        color: #FFF !important;
        padding: 8px;
        margin: 10px -3mm;
        text-align: center;
      }
      .total-texto {
        font-size: 20px !important;
        font-weight: 900 !important;
        color: #FFF !important;
      }
      .total-monto {
        font-size: 24px !important;
        font-weight: 900 !important;
        color: #FFF !important;
      }
      .footer {
        text-align: center;
        margin-top: 15px;
        font-size: 14px;
      }
      .footer-importante {
        font-weight: 900;
        font-size: 16px;
        margin: 10px 0;
      }
      img {
        max-width: 120px !important;
        height: auto !important;
        filter: contrast(2) brightness(0.8);
        margin: 10px auto;
        display: block;
      }
    ` : `
      @page { size: A4; margin: 20mm; }
      body {
        font-family: Arial, sans-serif;
        font-size: 12px;
        margin: 0;
        padding: 0;
      }
    `;
    
    // HTML optimizado para mejor legibilidad
    const htmlOptimizado = `
      <html>
        <head>
          <title>Ticket - ${venta.numero}</title>
          <meta charset="utf-8">
          <style>${estilos}</style>
        </head>
        <body>
          ${formatoSeleccionado === 'termico' ? generarHTMLTermico() : contenido.innerHTML}
        </body>
      </html>
    `;
    
    ventanaImpresion.document.write(htmlOptimizado);
    ventanaImpresion.document.close();
    ventanaImpresion.focus();
    
    setTimeout(() => {
      ventanaImpresion.print();
      ventanaImpresion.close();
      toast.success('Ticket enviado a la impresora');
    }, 500);
  };

  const descargarPDF = async () => {
    const input = formatoSeleccionado === 'termico' ? ticketTermicoRef.current : ticketA4Ref.current;
    if (!input) return;
    try {
      const canvas = await html2canvas(input);
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`ticket-venta-${venta.numero || 'SN'}.pdf`);
    } catch (error) {
      toast.error('Error al generar el PDF');
      console.error(error);
    }
  };
  
  /**
   * Genera HTML optimizado para impresión térmica
   */
  const generarHTMLTermico = () => {
    const { fecha, hora } = formatFechaHora(venta.fecha);
    return `
      <div class="encabezado">
        ${empresaConfig.mostrar_logo && empresaConfig.logo_url ? `<img src="${empresaConfig.logo_url}" alt="Logo">` : ''}
        <div class="titulo-principal">${empresaConfig.nombre_fantasia || empresaConfig.razon_social}</div>
        ${empresaConfig.slogan ? `<div class="subtitulo">${empresaConfig.slogan}</div>` : ''}
        <div class="subtitulo">${empresaConfig.direccion_calle}</div>
        <div class="subtitulo">${empresaConfig.direccion_localidad}, ${empresaConfig.direccion_provincia}</div>
        <div class="subtitulo">Tel: ${empresaConfig.telefono_principal}</div>
      </div>
      <hr class="separador-doble">
      <div class="seccion">
        <div style="text-align: center; font-size: 18px; font-weight: 900;">TICKET DE VENTA</div>
        <div style="text-align: center; font-size: 20px; font-weight: 900; margin: 5px 0;">${venta.numero || 'S/N'}</div>
      </div>
      <hr class="separador">
      <div class="seccion">
        <div class="fila"><span class="col-izq">FECHA:</span><span class="col-der">${fecha}</span></div>
        <div class="fila"><span class="col-izq">HORA:</span><span class="col-der">${hora}</span></div>
        <div class="fila"><span class="col-izq">VENDEDOR:</span><span class="col-der">${venta.usuario_nombre || venta.vendedor || 'Sistema'}</span></div>
        ${venta.cliente_nombre && venta.cliente_nombre !== 'Cliente General' ? `<div class="fila"><span class="col-izq">CLIENTE:</span><span class="col-der">${venta.cliente_nombre}</span></div>` : ''}
      </div>
      <hr class="separador-doble">
      <div class="seccion">
        <table class="tabla-productos">
          <tr>
            <td style="font-weight:900;">Producto</td>
            <td style="font-weight:900; text-align:center;">P.Unit</td>
            <td style="font-weight:900; text-align:center;">Cant</td>
            <td style="font-weight:900; text-align:right;">Total</td>
          </tr>
          ${(venta.detalles && venta.detalles.length > 0) ? venta.detalles.map(item => {
            // Calcular cantidad total para promociones
            const cantidadTotal = item.cantidadTotal || item.cantidad;
            const unidadesGratis = item.unidadesGratis || 0;
            const cantidadOriginal = item.cantidadOriginal || item.cantidad;
            
            // CORREGIDO: Calcular desglose de precios para promociones
            const precioUnitario = item.precio_unitario || item.precio;
            const subtotalSinDescuento = precioUnitario * cantidadTotal;
            const descuentoUnidadesGratis = precioUnitario * unidadesGratis;
            // CORREGIDO: El precio final debe ser lo que realmente paga el cliente
            const precioFinal = precioUnitario * cantidadOriginal;
            
            return `
            <tr>
              <td style="font-size:13px;">${item.producto_info?.nombre || item.nombre_producto || item.producto || 'Producto'}</td>
              <td style="text-align:center;">${formatMoneda(precioUnitario)}</td>
              <td style="text-align:center;">${cantidadTotal}${unidadesGratis > 0 ? ` (${cantidadOriginal}+${unidadesGratis} gratis)` : ''}</td>
              <td style="text-align:right; font-weight:900;">${formatMoneda(precioFinal)}</td>
            </tr>
            ${unidadesGratis > 0 ? `
            <tr style="font-size:11px; color:#666;">
              <td colspan="2"></td>
              <td style="text-align:center;">Subtotal: ${formatMoneda(subtotalSinDescuento)}</td>
              <td style="text-align:right;">-${formatMoneda(descuentoUnidadesGratis)}</td>
            </tr>
            ` : ''}
          `;
          }).join('') : `
            <tr>
              <td colspan="4" style="text-align: center; padding: 20px;">No hay productos en esta venta</td>
            </tr>
          `}
        </table>
      </div>
      <hr class="separador-doble">
      <div class="seccion">
        <div class="fila"><span class="col-izq">SUBTOTAL:</span><span class="col-der">${formatMoneda(venta.subtotal || 0)}</span></div>
      </div>
      <div class="total-seccion">
        <div class="total-texto">TOTAL A PAGAR</div>
        <div class="total-monto">${formatMoneda(venta.total || 0)}</div>
      </div>
      <div class="seccion">
        <div class="fila"><span class="col-izq">FORMA DE PAGO:</span><span class="col-der">${(venta.metodo_pago || 'efectivo').toUpperCase()}</span></div>
        <div class="fila"><span class="col-izq">ESTADO:</span><span class="col-der">${(venta.estado || 'completada').toUpperCase()}</span></div>
      </div>
      ${venta.notas ? `
      <hr class="separador">
      <div class="seccion">
        <div style="text-align: center; font-size: 14px; font-weight: 900; color: #d97706;">⚠️ NOTAS DE LA VENTA</div>
        <div style="font-size: 11px; color: #d97706; text-align: center; margin-top: 5px;">
          ${venta.notas.split('\n').map(nota => `<div>${nota}</div>`).join('')}
        </div>
      </div>
      ` : ''}
      <hr class="separador-doble">
      <div class="footer">
        <div class="footer-importante">¡GRACIAS POR SU COMPRA!</div>
        <div>Conserve este ticket como comprobante</div>
        ${empresaConfig.cuit ? `<div style="margin-top: 10px;">CUIT: ${empresaConfig.cuit}</div>` : ''}
      </div>
    `;
  };
  
  // Verificar que venta existe antes de procesarla
  if (!venta) {
    return (
      <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-8">
          <p className="text-red-500">Error: No se encontraron datos de la venta</p>
          <button
            onClick={onClose}
            className="mt-4 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cerrar
          </button>
        </div>
      </div>
    );
  }

  const { fecha, hora } = formatFechaHora(venta.fecha);

  if (cargandoConfig) {
    return (
      <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
        <div className="bg-white rounded-lg p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-center">Cargando configuración...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
          {/* Header con botones */}
          <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900 flex items-center">
              <FaReceipt className="mr-2" />
              Ticket de Venta - {venta.numero}
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={imprimirTicket}
                className="inline-flex items-center px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none"
              >
                <FaPrint className="mr-1" /> Imprimir
              </button>
              <button
                onClick={descargarPDF}
                className="inline-flex items-center px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 focus:outline-none"
              >
                <FaDownload className="mr-1" /> Descargar PDF
              </button>
              <button
                onClick={onClose}
                className="inline-flex items-center px-3 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 focus:outline-none"
              >
                <FaTimes className="mr-1" /> Cerrar
              </button>
            </div>
          </div>
          {/* Contenido del ticket con scroll */}
          <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 120px)' }}>
            <div className="flex justify-center">
              {formatoSeleccionado === 'termico' ? (
                // Template Térmico 80mm - Vista previa
                <div 
                  ref={ticketTermicoRef}
                  className="ticket-container bg-white p-4 border-2 border-gray-300"
                  style={{ 
                    fontFamily: 'Consolas, Courier New, monospace', 
                    fontSize: '14px',
                    fontWeight: '700',
                    width: '320px',
                    margin: '0 auto',
                    backgroundColor: 'white',
                    color: '#000'
                  }}
                >
                  {/* Vista previa del ticket con estilos inline para simular impresión */}
                  <div dangerouslySetInnerHTML={{ __html: generarHTMLTermico() }} />
                </div>
              ) : (
                // Template A4
                <div 
                  ref={ticketA4Ref}
                  className="bg-white p-8"
                  style={{ 
                    fontFamily: 'Arial, sans-serif', 
                    fontSize: '12px',
                    width: '210mm',
                    minHeight: '297mm',
                    margin: '0 auto'
                  }}
                >
                  {/* Contenido A4 */}
                  <div className="text-center mb-6">
                    <h1 className="text-2xl font-bold mb-2">{empresaConfig.nombre_fantasia || empresaConfig.razon_social}</h1>
                    <p className="text-sm text-gray-600">{empresaConfig.direccion_calle}</p>
                    <p className="text-sm text-gray-600">{empresaConfig.direccion_localidad}, {empresaConfig.direccion_provincia}</p>
                    <p className="text-sm text-gray-600">Tel: {empresaConfig.telefono_principal}</p>
                  </div>
                  
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-bold">TICKET DE VENTA</h2>
                    <p className="text-lg font-bold">{venta.numero}</p>
                  </div>
                  
                  <div className="mb-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-bold">Fecha:</span> {fecha}
                      </div>
                      <div>
                        <span className="font-bold">Hora:</span> {hora}
                      </div>
                      <div>
                        <span className="font-bold">Vendedor:</span> {venta.usuario_nombre || 'Sistema'}
                      </div>
                      {venta.cliente_nombre && venta.cliente_nombre !== 'Cliente General' && (
                        <div>
                          <span className="font-bold">Cliente:</span> {venta.cliente_nombre}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-2 text-left">Producto</th>
                          <th className="border border-gray-300 p-2 text-center">P.Unit</th>
                          <th className="border border-gray-300 p-2 text-center">Cant</th>
                          <th className="border border-gray-300 p-2 text-right">Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {venta.detalles && venta.detalles.map((item, index) => {
                          const cantidadTotal = item.cantidadTotal || item.cantidad;
                          const unidadesGratis = item.unidadesGratis || 0;
                          const cantidadOriginal = item.cantidadOriginal || item.cantidad;
                          const precioUnitario = item.precio_unitario || item.precio;
                          const subtotalSinDescuento = precioUnitario * cantidadTotal;
                          const descuentoUnidadesGratis = precioUnitario * unidadesGratis;
                          const precioFinal = item.precio_total || (precioUnitario * cantidadOriginal);
                          
                          return (
                            <React.Fragment key={index}>
                              <tr>
                                <td className="border border-gray-300 p-2">{item.producto_info?.nombre || item.nombre_producto || item.producto || 'Producto'}</td>
                                <td className="border border-gray-300 p-2 text-center">{formatMoneda(precioUnitario)}</td>
                                <td className="border border-gray-300 p-2 text-center">{cantidadTotal}{unidadesGratis > 0 ? ` (${cantidadOriginal}+${unidadesGratis} gratis)` : ''}</td>
                                <td className="border border-gray-300 p-2 text-right font-bold">{formatMoneda(precioFinal)}</td>
                              </tr>
                              {unidadesGratis > 0 && (
                                <tr className="text-xs text-gray-600">
                                  <td colSpan="2" className="border border-gray-300 p-1"></td>
                                  <td className="border border-gray-300 p-1 text-center">Subtotal: {formatMoneda(subtotalSinDescuento)}</td>
                                  <td className="border border-gray-300 p-1 text-right">-{formatMoneda(descuentoUnidadesGratis)}</td>
                                </tr>
                              )}
                            </React.Fragment>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-lg">
                      <span className="font-bold">SUBTOTAL:</span>
                      <span className="font-bold">{formatMoneda(venta.subtotal || 0)}</span>
                    </div>
                    <div className="flex justify-between text-xl font-bold border-t-2 pt-2">
                      <span>TOTAL A PAGAR:</span>
                      <span>{formatMoneda(venta.total || 0)}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4 text-sm">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="font-bold">Forma de Pago:</span> {(venta.metodo_pago || 'efectivo').toUpperCase()}
                      </div>
                      <div>
                        <span className="font-bold">Estado:</span> {(venta.estado || 'completada').toUpperCase()}
                      </div>
                    </div>
                  </div>
                  
                  {venta.notas && (
                    <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                      <h3 className="font-bold text-yellow-800 mb-2">⚠️ NOTAS DE LA VENTA</h3>
                      <div className="text-sm text-yellow-700">
                        {venta.notas.split('\n').map((nota, index) => (
                          <div key={index} className="mb-1">{nota}</div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="text-center mt-8">
                    <p className="text-lg font-bold">¡GRACIAS POR SU COMPRA!</p>
                    <p className="text-sm text-gray-600">Conserve este ticket como comprobante</p>
                    {empresaConfig.cuit && (
                      <p className="text-sm text-gray-600 mt-2">CUIT: {empresaConfig.cuit}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketVenta;