import React from "react";

function Scheduler() {
  return (
    <div
      className="flex items-center justify-center min-h-screen"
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
      <div className="relative bg-sky-50 rounded-xl shadow-lg p-8 w-full max-w-3xl border border-sky-300">

        <a href="/dashboard" className="text-blue-500 hover:underline"> ← Regresar a Dashboard </a>
        
        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-sky-800 mb-2">
          Daily Timeboxing Planner
        </h1>
        <p className="text-center text-sky-600 mb-6">
          Organiza tu día con claridad
        </p>

        {/* Date */}
        <div className="mb-6">
          <label className="block text-sky-700 font-semibold mb-2">Fecha</label>
          <input
            type="date"
            className="w-full px-4 py-2 border border-sky-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500 bg-white text-sky-900"
          />
        </div>

        {/* Top Priorities */}
        <div className="mb-6">
          <h2 className="text-sky-700 font-semibold mb-2">Top Priorities</h2>
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <input
                key={i}
                type="text"
                placeholder={`Prioridad ${i}`}
                className="w-full px-4 py-2 border border-sky-300 rounded-lg bg-white text-sky-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            ))}
          </div>
        </div>

        {/* Brain Dump */}
        <div className="mb-6">
          <h2 className="text-sky-700 font-semibold mb-2">Brain Dump</h2>
          <textarea
            rows="4"
            placeholder="Escribe tus ideas aquí..."
            className="w-full px-4 py-2 border border-sky-300 rounded-lg bg-white text-sky-900 focus:outline-none focus:ring-2 focus:ring-sky-500"
          ></textarea>
        </div>

        {/* Time Schedule */}
        <div>
          <h2 className="text-sky-700 font-semibold mb-2">Horario</h2>
          <div className="overflow-x-auto border border-sky-300 rounded-lg">
            <table className="w-full text-sky-900">
              <thead className="bg-sky-100">
                <tr>
                  <th className="px-2 py-1 border border-sky-300">Hora</th>
                  <th className="px-2 py-1 border border-sky-300">:00</th>
                  <th className="px-2 py-1 border border-sky-300">:30</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 19 }, (_, i) => {
                  const hour = i + 5; // 5 AM to 11 PM
                  return (
                    <tr key={hour}>
                      <td className="px-2 py-1 border border-sky-300 font-semibold">
                        {hour}:00
                      </td>
                      <td className="px-2 py-1 border border-sky-300">
                        <input
                          type="text"
                          className="w-full px-2 py-1 bg-white rounded focus:outline-none focus:ring-1 focus:ring-sky-500"
                        />
                      </td>
                      <td className="px-2 py-1 border border-sky-300">
                        <input
                          type="text"
                          className="w-full px-2 py-1 bg-white rounded focus:outline-none focus:ring-1 focus:ring-sky-500"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-xs text-center text-sky-500 mt-6">
          ✦ Diseñado para productividad ₍^. .^₎⟆ ✦
        </p>
      </div>
    </div>
  );
}

export default Scheduler;
