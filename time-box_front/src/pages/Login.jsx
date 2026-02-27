import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [user, setUser] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (user.trim().length > 2) {
      localStorage.setItem("username_current", user);
      navigate("/dashboard");
    } else {
      alert("El nombre de usuario debe tener al menos 3 letras");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen"
        style={{
            backgroundImage: `
            repeating-linear-gradient(
                to bottom,
                #86a39b, /* base sky-950 */
                #86a39b 29px,
                #1e293b 30px /* faint line every 30px */
            )
            `,
        }}
    >
      <div className="relative bg-sky-50 rounded-xl shadow-lg p-8 w-full max-w-md border border-sky-300">
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-sky-800 mb-2">
          Daily Planner Login
        </h1>
        <p className="text-center text-sky-600 mb-6">
          Ingrese sus datos para comenzar
        </p>

        {/* Divider line */}
        <hr className="border-sky-300 mb-6" />

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sky-700 font-semibold mb-2">
              Nombre de usuario
            </label>
            <input
              type="text"
              placeholder="Tu nombre"
              onChange={(e) => setUser(e.target.value)}
              required
              className="w-full px-4 py-2 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white text-sky-900"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-500 hover:to-sky-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200"
          >
            Ingresar
          </button>
        </form>

        {/* Footer note */}
        <p className="text-xs text-center text-sky-500 mt-6">
          ✦ Organiza tu día con estilo ✦
        </p>
      </div>
    </div>
  );
}

export default Login;
