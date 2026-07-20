import { useState } from "react";
// Importamos tus páginas reales con tus nombres de archivos
import Catalog from "./pages/Catalog";
import Login from "./pages/Login";
import AddProduct from "./pages/AddProduct"; // <-- Tu archivo largo original

function App() {
  // Ponemos "catalog" para que arranque directo en el catálogo
  const [currentScreen, setCurrentScreen] = useState("catalog");

  const renderScreen = () => {
    switch (currentScreen) {
      case "catalog":
        return <Catalog />;
      case "publish":
        return <AddProduct />; // <-- Aquí va a cargar tu formulario largo completo
      case "login":
        return <Login />;
      default:
        return <Catalog />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col justify-between">
      
      {/* 🟢 BARRA DE NAVEGACIÓN SUPERIOR (NAVBAR) */}
      <nav className="bg-emerald-950 text-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo o Título */}
            <div 
              onClick={() => setCurrentScreen("catalog")} 
              className="flex items-center space-x-2 cursor-pointer select-none"
            >
              <span className="text-xl font-black font-serif tracking-tight text-amber-400">
                Agro Córdoba Digital
              </span>
            </div>

            {/* Botones del Menú */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button
                onClick={() => setCurrentScreen("catalog")}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  currentScreen === "catalog" 
                    ? "bg-emerald-800 text-amber-400 shadow-inner" 
                    : "hover:bg-emerald-900 text-gray-200"
                }`}
              >
                📋 Catálogo
              </button>

              <button
                onClick={() => setCurrentScreen("publish")}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  currentScreen === "publish" 
                    ? "bg-emerald-800 text-amber-400 shadow-inner" 
                    : "hover:bg-emerald-900 text-gray-200"
                }`}
              >
                ➕ Publicar
              </button>

              <button
                onClick={() => setCurrentScreen("login")}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer ${
                  currentScreen === "login" 
                    ? "bg-amber-400 text-emerald-950 shadow-lg" 
                    : "bg-emerald-900 text-white hover:bg-emerald-800 border border-emerald-800"
                }`}
              >
                👤 Ingresar
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* 🟡 CONTENIDO DINÁMICO */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        <div className="bg-white rounded-3xl p-2 sm:p-6 shadow-sm border border-gray-100 min-h-[60vh]">
          {renderScreen()}
        </div>
      </main>

      {/* 🟤 PIE DE PÁGINA */}
      <footer className="bg-emerald-950 text-emerald-200/60 border-t border-emerald-900 py-4 text-center text-xs font-medium">
        <p>&copy; 2026 Agro Córdoba Digital - Sena ADSO. Todos los derechos reservados.</p>
      </footer>

    </div>
  );
}

export default App;