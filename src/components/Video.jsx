import React from 'react'

function Video({ src, titulo }) {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-slate-800 border border-slate-700 hover:shadow-2xl transition-shadow duration-300 group">
      {/* Contenedor del Video */}
      <div className="relative aspect-video bg-black overflow-hidden">
        <video 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          controls
        >
          <source src={src} type="video/mp4" />
          Tu navegador no soporta videos.
        </video>
      </div>
      
      {/* Información */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-white line-clamp-2 hover:text-indigo-400 transition-colors cursor-pointer">
          {titulo || "Video sin título"}
        </h3>
      </div>
    </div>
  )
}

export default Video
