// Importamos "useState" para capturar los datos que escribas en el formulario
import { useState } from "react";
// Importamos iconos profesionales para darle estilo de panel de control
import { FiPlusCircle, FiFileText, FiDollarSign, FiAnchor, FiActivity } from "react-icons/fi";

const AdminProducts = () => {
  // Estado para capturar la información del formulario del nuevo animal
  const [nuevoAnimal, setNuevoAnimal] = useState({
    tipo: "cerdo",
    raza: "",
    peso: "",
    edad: "",
    precio: "",
    descripcion: ""
  });

  // Función para capturar lo que el usuario escribe en cada campo
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNuevoAnimal({ ...nuevoAnimal, [name]: value });
  };

  // Función simulada para guardar el animal en la base de datos de MySQL
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`🎉 ¡Lote registrado con éxito! \nEspecie: ${nuevoAnimal.tipo.toUpperCase()} \nRaza: ${nuevoAnimal.raza} \nListo para guardarse en la base de datos.`);
    
    // Limpiamos el formulario después de enviar
    setNuevoAnimal({
      tipo: "cerdo",
      raza: "",
      peso: "",
      edad: "",
      precio: "",
      descripcion: ""
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* 👑 ENCABEZADO DEL PANEL DE CONTROL */}
      <div className="border-b border-gray-200 pb-5">
        <span className="bg-purple-100 text-purple-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Panel de Administración
        </span>
        <h2 className="text-3xl font-extrabold text-gray-800 font-serif mt-2">Registrar Nuevo Lote</h2>
        <p className="text-gray-500 mt-1 text-sm">
          Añade nuevos animales al inventario de Agro Córdoba Digital. Se guardarán automáticamente en la base de datos.
        </p>
      </div>

      {/* 📝 FORMULARIO DE REGISTRO */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Selección de Especie */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 block">Tipo de Animal</label>
              <select 
                name="tipo"
                value={nuevoAnimal.tipo}
                onChange={handleChange}
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 bg-gray-50 cursor-pointer"
              >
                <option value="cerdo">Cerdo de Engorde 🐷</option>
                <option value="pollo">Pollo de Campo 🐤</option>
              </select>
            </div>

            {/* 2. Campo Raza */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 block flex items-center gap-1">
                <FiAnchor className="text-emerald-600" /> Raza o Variedad
              </label>
              <input 
                type="text" 
                name="raza"
                value={nuevoAnimal.raza}
                onChange={handleChange}
                placeholder="Ej: Pietrain puro / Cobb 500" 
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            {/* 3. Campo Peso */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 block flex items-center gap-1">
                <FiActivity className="text-emerald-600" /> Peso Promedio (Lote / Unidad)
              </label>
              <input 
                type="text" 
                name="peso"
                value={nuevoAnimal.peso}
                onChange={handleChange}
                placeholder="Ej: 90 kg / 3.5 kg" 
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            {/* 4. Campo Edad */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 block">Edad del Lote</label>
              <input 
                type="text" 
                name="edad"
                value={nuevoAnimal.edad}
                onChange={handleChange}
                placeholder="Ej: 5 meses / 45 días" 
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            {/* 5. Campo Precio */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-bold text-gray-700 block flex items-center gap-1">
                <FiDollarSign className="text-emerald-600" /> Precio Venta (COP)
              </label>
              <input 
                type="text" 
                name="precio"
                value={nuevoAnimal.precio}
                onChange={handleChange}
                placeholder="Ej: 950,000" 
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                required
              />
            </div>

            {/* 6. Campo Descripción */}
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-bold text-gray-700 block flex items-center gap-1">
                <FiFileText className="text-emerald-600" /> Descripción Detallada del Estado de los Animales
              </label>
              <textarea 
                name="descripcion"
                value={nuevoAnimal.descripcion}
                onChange={handleChange}
                rows="4"
                placeholder="Detalla la alimentación, planes de vacunación, condiciones de crianza..." 
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500"
                required
              ></textarea>
            </div>

          </div>

          {/* Botón para enviar el formulario */}
          <button 
            type="submit" 
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer text-base"
          >
            <FiPlusCircle className="text-xl" /> Publicar Animal en la Plataforma
          </button>

        </form>
      </div>
    </div>
  );
};

export default AdminProducts;