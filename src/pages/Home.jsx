import { Link } from "react-router-dom";
// Importamos iconos profesionales
import { FiArrowRight, FiCheckCircle, FiShield, FiTruck } from "react-icons/fi";

const Home = () => {
  return (
    <div className="space-y-16">
      
      {/* 🌟 SECCIÓN HERO / BIENVENIDA */}
      <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white rounded-3xl p-8 md:p-16 text-center space-y-6 shadow-lg">
        <h1 className="text-4xl md:text-6xl font-black font-serif tracking-tight leading-tight">
          Agro Córdoba Digital
        </h1>
        <p className="text-emerald-100/90 text-sm md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Conectamos a los productores de ganado de la región directamente con compradores. 
          Compra de cerdos de engorde y pollos de campo de forma directa, segura y sin intermediarios.
        </p>
        <div className="pt-4">
          <Link 
            to="/catalogo" 
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-emerald-950 font-black px-8 py-4 rounded-2xl transition duration-300 transform hover:scale-105 active:scale-95 shadow-lg text-base cursor-pointer"
          >
            Explorar Catálogo de Lotes <FiArrowRight className="text-lg" />
          </Link>
        </div>
      </div>

      {/* 🐷 Categorías Principales con fotos reales */}
      <div className="space-y-6">
        <h2 className="text-2xl font-extrabold text-gray-800 font-serif">¿Qué estás buscando hoy?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Tarjeta Cerdos */}
          <Link to="/catalogo" className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition duration-300 flex flex-col sm:flex-row">
            <div className="sm:w-1/3 h-40 sm:h-auto relative">
              <img 
                src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=300&q=80" 
                alt="Cerdos" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="p-6 sm:w-2/3 space-y-2">
              <h3 className="text-xl font-bold text-gray-800">Cerdos de Engorde</h3>
              <p className="text-gray-500 text-sm">Razas seleccionadas de excelente rendimiento cárnico y genética de primera.</p>
              <span className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1 pt-2 group-hover:underline">
                Ver lotes porcinos <FiArrowRight />
              </span>
            </div>
          </Link>

          {/* Tarjeta Pollos */}
          <Link to="/catalogo" className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition duration-300 flex flex-col sm:flex-row">
            <div className="sm:w-1/3 h-40 sm:h-auto relative">
              <img 
                src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=300&q=80" 
                alt="Pollos" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="p-6 sm:w-2/3 space-y-2">
              <h3 className="text-xl font-bold text-gray-800">Pollos de Campo</h3>
              <p className="text-gray-500 text-sm">Criados con alimentación balanceada, saludables y listos para consumo.</p>
              <span className="text-xs font-bold text-emerald-600 inline-flex items-center gap-1 pt-2 group-hover:underline">
                Ver lotes avícolas <FiArrowRight />
              </span>
            </div>
          </Link>

        </div>
      </div>

      {/* ⭐ ¿Por qué elegirnos? (Genera muchísima confianza) */}
      <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-3xl p-8 md:p-12">
        <h2 className="text-2xl font-extrabold text-gray-800 font-serif text-center mb-10">
          ¿Por qué comprar en Agro Córdoba Digital?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div className="space-y-3">
            <div className="mx-auto w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xl">
              <FiCheckCircle />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Directo de Granja</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Trato directo con los productores del departamento de Córdoba, garantizando frescura y precios justos.
            </p>
          </div>

          <div className="space-y-3">
            <div className="mx-auto w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xl">
              <FiShield />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Crianza Garantizada</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Animales sanos con planes de vacunación completos, criados bajo estrictos estándares de calidad.
            </p>
          </div>

          <div className="space-y-3">
            <div className="mx-auto w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xl">
              <FiTruck />
            </div>
            <h3 className="text-lg font-bold text-gray-800">Negociación Directa</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Tú coordinas el punto de entrega directamente con el vendedor usando nuestro enlace de WhatsApp.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Home;