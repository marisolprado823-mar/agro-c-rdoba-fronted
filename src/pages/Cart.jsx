// Importamos iconos profesionales para el carrito y el formulario
import { FiTrash2, FiShoppingBag, FiUser, FiPhone, FiMapPin } from "react-icons/fi";

const Cart = () => {
  // Simulamos que el usuario ya agregó un lote de cerdos al carrito de "Cerdito y Pollito"
  const itemsEnCarrito = [
    {
      id: 1,
      tipo: "cerdo",
      raza: "Pietrain x Landrace",
      cantidad: 1,
      peso: "95 kg",
      precioUnitario: 950000,
      imagen: "🐷"
    }
  ];

  // Calculamos el total de la compra
  const total = itemsEnCarrito.reduce((acc, item) => acc + (item.precioUnitario * item.cantidad), 0);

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
          
          {/* 🛒 COLUMNA IZQUIERDA: Lista de animales seleccionados (Ocupa 2 de 3 columnas) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-bold text-gray-700">Animales en tu pedido</h3>
            
            {itemsEnCarrito.map((item) => (
              <div 
                key={item.id} 
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                {/* Icono y nombre del lote */}
                <div className="flex items-center space-x-4">
                  <span className="text-5xl bg-gray-50 p-3 rounded-2xl">{item.imagen}</span>
                  <div>
                    <h4 className="text-lg font-bold text-gray-800">{item.raza}</h4>
                    <p className="text-xs text-gray-400 uppercase font-semibold">
                      {item.tipo === "cerdo" ? "Porcino" : "Avícola"}
                    </p>
                    <p className="text-sm text-gray-500 mt-1"><strong>Peso aprox:</strong> {item.peso}</p>
                  </div>
                </div>

                {/* Cantidad y Precio */}
                <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto">
                  <div className="text-right">
                    <span className="text-xs text-gray-400 block font-semibold">PRECIO</span>
                    <span className="text-base font-extrabold text-emerald-700">
                      {(item.precioUnitario).toLocaleString('es-CO')} COP
                    </span>
                  </div>
                  
                  {/* Botón de eliminar del carrito */}
                  <button className="text-red-500 hover:text-red-700 p-2 rounded-xl bg-red-50 hover:bg-red-100 transition cursor-pointer">
                    <FiTrash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 📝 COLUMNA DERECHA: Formulario de contacto y Total (Ocupa 1 columna) */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-6 h-fit">
            <h3 className="text-lg font-bold text-gray-800 border-b border-gray-100 pb-3">Resumen de Compra</h3>
            
            {/* Mostrar el Total */}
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

            {/* FORMULARIO DE REGISTRO / COORDINACIÓN */}
            <form className="space-y-4 pt-4 border-t border-gray-100">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Datos del Comprador</span>
              
              {/* Campo Nombre */}
              <div className="relative">
                <FiUser className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Tu Nombre Completo" 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Campo Teléfono */}
              <div className="relative">
                <FiPhone className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="tel" 
                  placeholder="Número de WhatsApp" 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Campo Municipio */}
              <div className="relative">
                <FiMapPin className="absolute left-3 top-3 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Municipio de entrega (Ej: La Apartada)" 
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Botón de enviar pedido */}
              <button 
                type="button" 
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition shadow-md hover:shadow-lg cursor-pointer text-center text-sm block"
              >
                Confirmar y enviar por WhatsApp 💬
              </button>
            </form>
          </div>

        </div>
      ) : (
        // Pantalla que se muestra si el carrito se vacía
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-4">
          <FiShoppingBag className="mx-auto text-6xl text-gray-300" />
          <h3 className="text-xl font-bold text-gray-700">Tu carrito está vacío</h3>
          <p className="text-gray-500 max-w-sm mx-auto">
            Aún no has agregado ningún lote de cerdos o pollos de engorde a tu pedido.
          </p>
        </div>
      )}
    </div>
  );
};

export default Cart;