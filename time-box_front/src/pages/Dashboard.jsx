import { useEffect, useState } from "react";

function Dashboard() {
  const [user, setUser] = useState("");

  useEffect(() => {
    // Recover the name of the user
    const storedUser = localStorage.getItem("username_current");
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  return (
    <div
      className="min-h-screen flex"
      style={{
        backgroundImage: `
          repeating-linear-gradient(
            to bottom,
            #86a39b,
            #86a39b 29px,
            #1e293b 30px
          )
        `,
      }}
    >
      {/* Sidebar */}
      <aside className="w-64 bg-emerald-800 shadow-lg flex flex-col fixed inset-y-0 left-0 border-r border-emerald-600">
        <div className="flex items-center justify-center p-4 text-xl font-semibold text-emerald-50 border-b border-emerald-600">
          <img
            src="src/assets/pokeball.png"
            alt="Logo"
            className="size-20 drop-shadow-glow"
          />
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <a href="#" className="block px-4 py-2 text-emerald-50 hover:bg-emerald-700 rounded-lg transition duration-200">
            Dashboard
          </a>
          <a href="/scheduler" className="block px-4 py-2 text-emerald-50 hover:bg-emerald-700 rounded-lg transition duration-200">
            Scheduler
          </a>
          <a href="#" className="block px-4 py-2 text-emerald-50 hover:bg-emerald-700 rounded-lg transition duration-200">
            Notes
          </a>
          <a href="#" className="block px-4 py-2 text-emerald-50 hover:bg-emerald-700 rounded-lg transition duration-200">
            Settings
          </a>
        </nav>
        <div className="mt-auto px-4 py-2 border-t border-emerald-600">
          <a href="/login" className="block px-4 py-2 text-emerald-50 hover:bg-emerald-700 rounded-lg transition duration-200">
            Logout
          </a>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 flex flex-col p-8">
        <div className="bg-white w-full shadow-md border border-sky-300 p-8 text-center mb-10">
          <h1 className="text-4xl font-extrabold text-sky-800">
            Bienvenido, {user}!
          </h1>
          <p className="text-sky-600 mt-2">
            ✦ Tu espacio de organización ✦
          </p>
        </div>

        {/* Placeholder cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {["Scheduler", "Notas rápidas", "Estadísticas", "Configuración"].map(
            (section) => (
              <div
                key={section}
                className="bg-sky-50 rounded-xl shadow-md border border-sky-300 p-6 flex items-center justify-center text-sky-700 font-semibold"
              >
                {section} (Próximamente)
              </div>
            )
          )}
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
