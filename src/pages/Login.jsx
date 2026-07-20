import { useState } from "react";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí se conectará con el backend en el futuro
    alert(`Intentando ingresar con: ${email}`);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 border border-gray-100 shadow-xl space-y-6">
        
        {/* Encabezado de la pantalla */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black font-serif text-emerald-950 tracking-tight">
            ¡Bienvenido de nuevo!
          </h2>
          <p className="text-xs font-medium text-gray-500">
            Ingresa tus credenciales para gestionar y publicar tus lotes en Agro Córdoba Digital.
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Campo: Correo Electrónico */}
          <div className="space-y-1">
            <label className="text-xs font-black text-gray-400 uppercase tracking-wider block">
              Correo Electrónico
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <FiMail size={18} />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@correo.com"
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-11 pr-4 text-sm font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-emerald-800 transition"
              />
            </div>
          </div>

          {/* Campo: Contraseña */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-black text-gray-400 uppercase tracking-wider">
                Contraseña
              </label>
              <a href="#olvide" className="text-[11px] font-bold text-emerald-700 hover:underline">
                ¿La olvidaste?
              </a>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <FiLock size={18} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-11 pr-12 text-sm font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:border-emerald-800 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          {/* Botón Ingresar */}
          <button
            type="submit"
            className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-black text-sm py-4 rounded-2xl shadow-lg transition duration-300 cursor-pointer mt-2"
          >
            Iniciar Sesión
          </button>
        </form>

        {/* Registro Alternativo */}
        <div className="text-center pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-500 font-medium">
            ¿No tienes una cuenta aún?{" "}
            <a href="#registro" className="font-black text-amber-600 hover:underline">
              Regístrate como productor
            </a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;