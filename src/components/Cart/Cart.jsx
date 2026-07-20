import { useState, useEffect } from "react";
// Importamos Link de React Router para navegar con botones reales
import { Link } from "react-router-dom";
import { FiTrash2, FiShoppingBag, FiUser, FiPhone, FiMapPin, FiArrowLeft } from "react-icons/fi";

const Cart = () => {
  const [itemsEnCarrito, setItemsEnCarrito] = useState([]);

  // Cargar los productos reales guardados en localStorage al entrar a la pantalla
  useEffect(() => {
    const carritoGuardado = JSON.parse(localStorage.getItem("carrito")) || [];
    setItemsEnCarrito(carritoGuardado);
  }, []);

  // Función para eliminar un animal individual del carrito
  const eliminarItem = (id) => {
    const nuevoCarrito = itemsEnCarrito.filter(item => item.id !== id);
    setItemsEnCarrito(nuevoCarrito);
    localStorage.setItem("carrito", JSON.stringify(nuevoCarrito));
    window.location.reload(); // Recarga para actualizar contador global
  };

  // Calcular el total dinámicamente
  const total = itemsEnCarrito.reduce((acc, item) => acc + item.precio, 0);

  return (
    <div className="space-y-8">
      {/* TÍTULO DE LA PÁGINA */}
      <div className="border-b border-gray-200 pb-5">
        <h2 className="text-3xl font-extrabold text-gray-800 font-serif">Tu Carrito de Pedidos</h2>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          Revisa los lotes seleccionados y completa tus datos para coordinar la entrega y el transporte.
        </p>
      </div>

      {itemsEnCarrito.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* 🛒 COLUMNA IZQUIERDA: Lista de animales seleccionados */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-gray-700">Animales en tu pedido</h3>
            
            {itemsEnCarrito.map((item) => (
              <div 
                key={item.id} 
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                {/* Foto Real en el carrito */}
                <div className="flex items-center space-x-4 w-full sm:w-auto">
                  <img 
                    src={item.imagen} 
                    alt={item.raza} 
                    className="w-16 h-16 object-cover rounded-xl shadow-inner"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-gray-800 leading-tight">{item.raza}</h4>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mt-0.5">
                      {item.especie === "cerdos" ? "🐖 Porcino" : "🐓 Avícola"}
                    </p>
                    <p className="text-xs text-gray-500 mt-1"><strong>Peso aprox:</strong> {item.peso}</p>
                  </div>
                </div>

                {/* Precio y Botón de Eliminar */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] text-gray-400 block font-semibold">PRECIO ESTIMADO</span>
                    <span className="text-base font-extrabold text-emerald-700">
                      {item.precio.toLocaleString('es-CO')} COP
                    </span>
                  </div>
                  
                  <button 
                    onClick={() => eliminarItem(item.id)}
                    className="text-red-500 hover:text-red-700 p-2.5 rounded-xl bg-red-50 hover:bg-red-100 transition duration-300 cursor-pointer"
                    title="Eliminar producto"
                  >
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 📝 COLUMNA DERECHA: Formulario y Total */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6 h-fit">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Resumen de Compra</h3>
            
            <div className="flex justify-between items-center text-gray-700">
              <span className="font-medium">Subtotal:</span>
              <span className="font-semibold">{total.toLocaleString('es-CO')} COP</span>
            </div>
            <div className="flex justify-between items-center border-t border-gray-100 pt-3 text-gray-900">
              <span className="font-extrabold text-lg">Total estimado:</span>
              <span className="font-black text-xl text-emerald-700">
                {total.toLocaleString('es-CO')} COP
              </span>
            </div>

            {/* FORMULARIO DE REGISTRO */}
            <form className="space-y-4 pt-4 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Datos del Comprador</span>
              
              <div className="relative">
                <FiUser className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Tu Nombre Completo" 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="relative">
                <FiPhone className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="tel" 
                  placeholder="Número de WhatsApp" 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div className="relative">
                <FiMapPin className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Municipio de entrega (Ej: La Apartada)" 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition duration-300 shadow-md hover:shadow-lg cursor-pointer text-center text-sm block"
              >
                Confirmar y enviar por WhatsApp 💬
              </button>
            </form>
          </div>

        </div>
      ) : (
        /* Pantalla que se muestra si el carrito se vacía */
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-6">
          <FiShoppingBag className="mx-auto text-6xl text-gray-300" />
          <div>
            <h3 className="text-xl font-bold text-gray-700">Tu carrito está vacío</h3>
            <p className="text-gray-500 max-w-sm mx-auto mt-2 text-sm">
              Aún no has seleccionado ningún lote de cerdos o pollos para comprar.
            </p>
          </div>
          <Link 
            to="/catalogo" 
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl transition duration-300 text-sm cursor-pointer shadow-sm"
          >
            <FiArrowLeft /> Ir al Catálogo a Comprar
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;