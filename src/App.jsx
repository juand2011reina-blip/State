import React, { useState } from 'react'
import './components/Video.jsx'
import Blooper from './assets/Bloopers.mp4'
import './App.css'

function App() {
  const [recibimiento, setRecibimiento] = useState(0)

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-6">
      {/* Contenedor Principal */}
      <div className="bg-slate-800 p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-6 max-w-sm w-full border border-slate-700">
        
        {/* Reproductor de Video Estilizado */}
        <div className="overflow-hidden rounded-xl shadow-lg border border-slate-600 bg-black w-full aspect-video">
          <video src={Blooper} controls className="w-full h-full object-cover" />
        </div>

        {/* Sección de Contador */}
        <div className="text-center">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Popularidad</p>
          <p className={`text-4xl font-black mt-1 transition-all duration-300 ${recibimiento >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {recibimiento > 0 ? `+${recibimiento}` : recibimiento}
          </p>
        </div>

        {/* Botones de Acción */}
        <div className="flex gap-4 w-full justify-center">
          <button 
            onClick={() => setRecibimiento(prev => prev + 1)}
            className="flex items-center justify-center p-3 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white rounded-xl border border-emerald-500/30 transition-all duration-200 active:scale-95 w-20 h-14"
            aria-label="Like"
          >
            <span className="text-2xl">👍</span>
          </button>
          
          <button 
            onClick={() => setRecibimiento(prev => prev - 1)}
            className="flex items-center justify-center p-3 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white rounded-xl border border-rose-500/30 transition-all duration-200 active:scale-95 w-20 h-14"
            aria-label="Dislike"
          >
            <span className="text-2xl">👎</span>
          </button>
        </div>

      </div>
    </div>
  )
}

export default App
