import { useState, useEffect } from "react";
// Importamos Link y Outlet de React Router para navegación e inyección de páginas
import { Link, Outlet } from "react-router-dom";
import { FiShoppingBag, FiLayers, FiHome, FiSettings } from "react-icons/fi";

const UserLayout = () => {
  const [cantidadCarrito, setCantidadCarrito] = useState(0);

  // Leer constantemente la cantidad de elementos en el localStorage
  useEffect(() => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    setCantidadCarrito(carrito.length);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between font-sans">
      
      {/* 🚀 BARRA DE NAVEGACIÓN PROFESIONAL */}
      <header className="bg-emerald-800 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-90">
            <span className="text-xl font-black font-serif tracking-tight">
              Agro Córdoba Digital
            </span>
          </Link>

          {/* Enlaces de Navegación */}
          <nav className="flex items-center gap-4 sm:gap-6">
            <Link 
              to="/" 
              className="text-sm font-semibold hover:text-emerald-200 transition flex items-center gap-1.5"
            >
              <FiHome /> <span className="hidden sm:inline">Inicio</span>
            </Link>

            <Link 
              to="/catalogo" 
              className="text-sm font-semibold hover:text-emerald-200 transition flex items-center gap-1.5"
            >
              <FiLayers /> <span className="hidden sm:inline">Catálogo</span>
            </Link>

            {/* Enlace dinámico al administrador */}
            <Link 
              to="/admin" 
              className="text-sm font-semibold text-emerald-100 hover:text-white bg-emerald-700/50 hover:bg-emerald-700 px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 border border-emerald-600/30"
              title="Panel de Administración"
            >
              <FiSettings /> <span className="hidden sm:inline">Admin</span>
            </Link>

            {/* Icono de Carrito con CONTADOR EN TIEMPO REAL */}
            <Link 
              to="/carrito" 
              className="relative bg-emerald-900/60 hover:bg-emerald-900 px-4 py-2 rounded-full transition flex items-center gap-2"
            >
              <FiShoppingBag className="text-lg" />
              <span className="text-xs font-bold hidden sm:inline">Carrito</span>
              {cantidadCarrito > 0 && (
                <span className="absolute -top-1.5 -right-1 bg-amber-400 text-emerald-950 text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center animate-bounce shadow">
                  {cantidadCarrito}
                </span>
              )}
            </Link>
          </nav>

        </div>
      </header>

      {/* 🏠 CONTENIDO DE CADA PÁGINA */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow w-full">
        {/* Aquí es donde React inyecta la página que corresponda */}
        <Outlet />
      </main>

      {/* 🍕 PIE DE PÁGINA (FOOTER) */}
      <footer className="bg-emerald-950 text-emerald-200/60 text-xs py-6 border-t border-emerald-900">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
          <p className="font-semibold text-emerald-200/80">
            &copy; {new Date().getFullYear()} Agro Córdoba Digital. Todos los derechos reservados.
          </p>
          <p>Desarrollado para el sector agropecuario del departamento de Córdoba, Colombia.</p>
        </div>
      </footer>

    </div>
  );
};

export default UserLayout;