import { useState } from "react";
import { FiPlusCircle, FiActivity, FiAlertTriangle } from "react-icons/fi";

const AddProduct = () => {
  // Estados
  const [tipoAnimal, setTipoAnimal] = useState("CERDO"); 
  const [raza, setRaza] = useState("");
  const [pesoPromedio, setPesoPromedio] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [precio, setPrecio] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [vacunas, setVacunas] = useState("");
  const [estadoSalud, setEstadoSalud] = useState("Excelente");

  const manejarPublicacion = (e) => {
    e.preventDefault();

    if (!raza || !pesoPromedio || !cantidad || !precio || !ubicacion) {
      alert("Por favor, llena los datos principales del lote.");
      return;
    }

    const nuevoLote = {
      tipoAnimal,
      raza,
      pesoPromedio: parseFloat(pesoPromedio),
      cantidad: parseInt(cantidad),
      precio: parseFloat(precio),
      ubicacion,
      salud: {
        estadoSalud,
        vacunasAplicadas: vacunas
      }
    };

    console.log("Enviando a la entidad Publicacion.java:", nuevoLote);
    alert("🎉 ¡Lote registrado con éxito en Agro Córdoba Digital! Ahora puedes ir al Catálogo para verlo.");
  };

  return (
    <div className="max-w-2xl mx-auto my-6 bg-white rounded-3xl p-8 border border-gray-100 shadow-xl">
      
      {/* Encabezado */}
      <div className="flex items-center gap-3 border-b border-gray-100 pb-5 mb-6">
        <FiPlusCircle className="text-emerald-700 text-3xl" />
        <div>
          <h2 className="text-2xl font-black font-serif text-gray-800">Publicar Nuevo Lote</h2>
          <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Formulario conectado a tus Entidades de Base de Datos</p>
        </div>
      </div>

      <form onSubmit={manejarPublicacion} className="space-y-6">
        
        {/* Sección 1: Datos del Animal */}
        <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 space-y-4">
          <h3 className="text-xs font-black text-emerald-800 uppercase tracking-wider flex items-center gap-2">
            📊 Información del Inventario
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">Tipo de Animal</label>
              <select 
                value={tipoAnimal} 
                onChange={(e) => setTipoAnimal(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-700"
              >
                <option value="CERDO">🐖 Cerdos / Porcinos</option>
                <option value="POLLO">🐓 Pollos / Aves</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">Raza o Línea genética</label>
              <input 
                type="text" 
                placeholder="Ej. Landrace, Pietrain, Cobb 500"
                value={raza}
                onChange={(e) => setRaza(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">Cantidad de Animales</label>
              <input 
                type="number" 
                placeholder="Ej. 15"
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">Peso Promedio (kg o lb)</label>
              <input 
                type="number" 
                placeholder="Ej. 90"
                value={pesoPromedio}
                onChange={(e) => setPesoPromedio(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-500 block mb-1">Ubicación del Lote</label>
              <input 
                type="text" 
                placeholder="Ej. La Apartada, Planeta Rica"
                value={ubicacion}
                onChange={(e) => setUbicacion(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-700"
              />
            </div>
          </div>
        </div>

        {/* Sección 2: Historial Sanitario */}
        <div className="bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 space-y-4">
          <h3 className="text-xs font-black text-emerald-800 uppercase tracking-wider flex items-center gap-2">
            <FiActivity className="text-emerald-700" /> Ficha Médica y Sanitaria
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-emerald-950 block mb-1">Estado General de Salud</label>
              <select 
                value={estadoSalud} 
                onChange={(e) => setEstadoSalud(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-700"
              >
                <option value="Excelente">🟢 Excelente (Óptimas condiciones)</option>
                <option value="Bueno">🟡 Bueno (En desarrollo normal)</option>
                <option value="En Tratamiento">🔴 En Tratamiento Preventivo</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-emerald-950 block mb-1 flex items-center gap-1">
                <FiAlertTriangle className="text-amber-600" /> Vacunas Aplicadas
              </label>
              <input 
                type="text" 
                placeholder="Ej. Peste Porcina, Newcastle, Vitaminas"
                value={vacunas}
                onChange={(e) => setVacunas(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-700"
              />
            </div>
          </div>
        </div>

        {/* Sección 3: Precio */}
        <div className="bg-amber-50/30 p-5 rounded-2xl border border-amber-100/50 space-y-3">
          <h3 className="text-xs font-black text-amber-900 uppercase tracking-wider">
            💰 Oferta Comercial
          </h3>
          <div>
            <label className="text-xs font-bold text-gray-500 block mb-1">Precio Total del Lote (COP)</label>
            <input 
              type="number" 
              placeholder="Ej. 1200000"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-xl p-3 text-sm font-bold text-gray-700 focus:outline-none focus:border-emerald-700"
            />
          </div>
        </div>

        {/* Botón */}
        <button
          type="submit"
          className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-4 rounded-xl shadow-md transition duration-300 transform active:scale-95 cursor-pointer text-sm"
        >
          Guardar y Publicar Lote
        </button>

      </form>
    </div>
  );
};

export default AddProduct;