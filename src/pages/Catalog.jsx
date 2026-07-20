import { useState } from "react";
import { FiGrid, FiX } from "react-icons/fi";
import { GiPig, GiChicken } from "react-icons/gi";

function Catalog() {
  const [categoria, setCategoria] = useState("TODOS");
  const [loteSeleccionado, setLoteSeleccionado] = useState(null); // Estado para controlar el Modal

  // Imágenes de respaldo codificadas nativas
  const imagenesFijas = {
    landrace: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='100%' height='100%' fill='%23fbcfe8'/><text x='50%' y='50%' font-family='sans-serif' font-size='24' font-weight='bold' fill='%239d174d' text-anchor='middle'>🐖 Lote Landrace Porcino</text></svg>",
    duroc: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='100%' height='100%' fill='%23f97316'/><text x='50%' y='50%' font-family='sans-serif' font-size='24' font-weight='bold' fill='%23ffffff' text-anchor='middle'>🐖 Lote Duroc Comercial</text></svg>",
    pollo: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'><rect width='100%' height='100%' fill='%23fef08a'/><text x='50%' y='50%' font-family='sans-serif' font-size='24' font-weight='bold' fill='%23a16207' text-anchor='middle'>🐓 Lote Avícola Gigante</text></svg>"
  };

  // Base de datos expandida con los campos exactos de tu Formulario de Publicación
  const lotes = [
    {
      id: 1,
      tipo: "CERDO",
      raza: "Landrace Americano",
      categoriaText: "PORCINO",
      descripcion: "Excelente genética, ideales para ceba rápida con baja conversión alimenticia.",
      precio: "4,500,000",
      peso: "95 kg prom.",
      cantidad: "10 cabezas",
      ubicacion: "La Apartada, Córdoba",
      salud: "Excelente (Óptimas condiciones)",
      vacunas: "Peste Porcina, Vitaminas completas",
      img: "https://www.porcicultura.com/img/posts/610a95574c865.jpg",
      backup: imagenesFijas.landrace
    },
    {
      id: 2,
      tipo: "POLLO",
      raza: "Pollo de Engorde Gigante",
      categoriaText: "AVÍCOLA",
      descripcion: "Lote de engorde. Criados con alimento de alta calidad en ambiente controlado.",
      precio: "350,000",
      peso: "3.2 kg prom.",
      cantidad: "50 unidades",
      ubicacion: "Planeta Rica, Córdoba",
      salud: "Excelente (Óptimas condiciones)",
      vacunas: "Newcastle, Gumboro",
      img: "https://www.avicultura.info/wp-content/uploads/2019/04/pollo-engorde.jpg",
      backup: imagenesFijas.pollo
    },
    {
      id: 3,
      tipo: "CERDO",
      raza: "Duroc Comercial",
      categoriaText: "PORCINO",
      descripcion: "Ideal para pie de cría o ceba. Gran resistencia al clima de Córdoba.",
      precio: "5,800,000",
      peso: "110 kg prom.",
      cantidad: "8 cabezas",
      ubicacion: "Montería, Córdoba",
      salud: "Excelente (Óptimas condiciones)",
      vacunas: "Peste Porcina, Triple Porcina",
      img: "https://www.zooflash.co/wp-content/uploads/2023/10/Raza-de-Cerdo-Duroc.jpg",
      backup: imagenesFijas.duroc
    }
  ];

  const lotesFiltrados = categoria === "TODOS" 
    ? lotes 
    : lotes.filter(lote => lote.tipo === categoria);

  return (
    <div className="space-y-8 p-4 relative">
      {/* Encabezado */}
      <div className="border-b border-gray-100 pb-4">
        <h1 className="text-3xl font-black font-serif text-emerald-950 tracking-tight">
          Lotes Disponibles
        </h1>
        <p className="text-sm text-gray-500 font-medium mt-1">
          Cerdos y pollos criados en el departamento de Córdoba. Compra directa y segura.
        </p>
      </div>

      {/* Botones de Filtro */}
      <div className="flex flex-wrap gap-3 items-center">
        <span className="text-xs font-black text-gray-400 uppercase tracking-wider mr-2">Filtrar:</span>
        <button
          onClick={() => setCategoria("TODOS")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition duration-300 cursor-pointer ${
            categoria === "TODOS" ? "bg-emerald-800 text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          <FiGrid /> Todos
        </button>

        <button
          onClick={() => setCategoria("CERDO")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition duration-300 cursor-pointer ${
            categoria === "CERDO" ? "bg-emerald-800 text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          <GiPig /> Cerdos
        </button>

        <button
          onClick={() => setCategoria("POLLO")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition duration-300 cursor-pointer ${
            categoria === "POLLO" ? "bg-emerald-800 text-white shadow-lg" : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          <GiChicken /> Pollos
        </button>
      </div>

      {/* Tarjetas de Catálogo */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {lotesFiltrados.map((lote) => (
          <div key={lote.id} className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition duration-300 flex flex-col">
            <div className="relative h-56 bg-gray-100">
              <img 
                src={lote.img} 
                alt={lote.raza} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = lote.backup;
                }}
              />
              <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[10px] font-black text-emerald-950 px-3 py-1.5 rounded-full uppercase flex items-center gap-1">
                {lote.tipo === "CERDO" ? <GiPig className="text-amber-700" /> : <GiChicken className="text-emerald-700" />} {lote.categoriaText}
              </span>
            </div>

            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div>
                <h3 className="text-xl font-black font-serif text-gray-800">{lote.raza}</h3>
                <p className="text-xs text-gray-500 mt-2 line-clamp-3">{lote.descripcion}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-gray-50 p-3 rounded-2xl text-xs font-bold text-gray-600">
                <div>📦 Cantidad: <span className="text-gray-900 font-black">{lote.cantidad}</span></div>
                <div>⚖️ Peso: <span className="text-gray-900 font-black">{lote.peso}</span></div>
              </div>

              <div className="pt-3 border-t flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black text-gray-400 block uppercase">Precio</span>
                  <span className="text-lg font-black text-emerald-950">${lote.precio} COP</span>
                </div>
                <button 
                  onClick={() => setLoteSeleccionado(lote)}
                  className="bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black text-xs px-4 py-3 rounded-xl transition cursor-pointer"
                >
                  Ver Detalles
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 🔴 MODAL VENTANA FLOTANTE: DETALLE DEL LOTE */}
      {loteSeleccionado && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
            {/* Cabecera del Modal */}
            <div className="p-6 bg-emerald-950 text-white flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-amber-400 bg-emerald-900 px-2.5 py-1 rounded-md">
                  Ficha Técnica Completa
                </span>
                <h2 className="text-2xl font-black font-serif mt-1">{loteSeleccionado.raza}</h2>
              </div>
              <button 
                onClick={() => setLoteSeleccionado(null)}
                className="p-2 bg-emerald-900 hover:bg-emerald-800 rounded-full transition cursor-pointer text-white"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Contenido del Detalle */}
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <span className="text-xs font-black text-gray-400 block uppercase">Descripción General</span>
                <p className="text-sm text-gray-700 font-medium mt-0.5">{loteSeleccionado.descripcion}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-b border-gray-100 py-3 text-sm">
                <div>📍 <span className="font-bold text-gray-500">Ubicación:</span> <span className="font-black text-gray-800 block">{loteSeleccionado.ubicacion}</span></div>
                <div>💰 <span className="font-bold text-gray-500">Precio Total:</span> <span className="font-black text-emerald-800 block">${loteSeleccionado.precio} COP</span></div>
                <div>📦 <span className="font-bold text-gray-500">Cantidad:</span> <span className="font-black text-gray-800 block">{loteSeleccionado.cantidad}</span></div>
                <div>⚖️ <span className="font-bold text-gray-500">Peso Promedio:</span> <span className="font-black text-gray-800 block">{loteSeleccionado.peso}</span></div>
              </div>

              {/* Ficha Sanitaria (Lo que pedía el Sena) */}
              <div className="bg-emerald-50/50 p-4 rounded-2xl space-y-2 border border-emerald-100">
                <h4 className="text-xs font-black text-emerald-900 uppercase tracking-wide flex items-center gap-1">
                  🩺 Ficha Médica y Sanitaria
                </h4>
                <div className="text-xs font-medium text-emerald-950">
                  <span className="font-bold">Estado de Salud:</span> {loteSeleccionado.salud}
                </div>
                <div className="text-xs font-medium text-emerald-950">
                  <span className="font-bold">Vacunas Aplicadas:</span> {loteSeleccionado.vacunas}
                </div>
              </div>

              {/* Botón de Acción Directa */}
              <div className="pt-2">
                <a 
                  href={`https://wa.me/573000000000?text=Hola,%20estoy%20interesado%20en%20el%20lote%20de%20${loteSeleccionado.raza}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  💬 Contactar al Productor vía WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Catalog;