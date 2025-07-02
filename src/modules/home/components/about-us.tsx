// src/components/pages/SobreNosotrosPage.tsx

import React from 'react';

// Un componente de icono simple como placeholder.
// Te recomiendo usar una librería como 'react-icons' o 'heroicons' para iconos reales en SVG.
const CheckIcon = () => (
  <svg className="h-6 w-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export const AboutUs = () => {
  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        {/* --- Cabecera --- */}
        <div className="text-center">
          <h1 className="text-base font-semibold text-green-600 tracking-wide uppercase">
            Nuestra Historia
          </h1>
          <p className="mt-1 text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Acortando la distancia entre la tierra y tu mesa.
          </p>
          <p className="max-w-3xl mt-5 mx-auto text-xl text-gray-500">
            Viradibor nace de la convicción de que la comida real, la que cuida de nosotros y de nuestro entorno, debe ser accesible para todos. Somos el puente que une a consumidores conscientes con los productores que son el alma de nuestra tierra.
          </p>
        </div>

        {/* --- Nuestra Misión --- */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Nuestra Misión
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
            Crear un sistema alimentario más justo, transparente y sostenible, eliminando intermediarios para que el valor se quede donde debe: en la calidad del producto y en el esfuerzo del productor.
          </p>
        </div>

        {/* --- Cómo lo hacemos (Grid) --- */}
        <div className="mt-16">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight text-center mb-12">
            ¿Cómo lo hacemos?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Card para Consumidores */}
            <div className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-green-700">
                Para ti, Consumidor
              </h3>
              <p className="mt-4 text-gray-600">
                Te ofrecemos una ventana directa a las mejores huertas, granjas y obradores de Euskadi. Explora, descubre y compra productos frescos, de temporada y de origen verificado con total confianza y recíbelos cómodamente en tu puerta.
              </p>
            </div>

            {/* Card para Productores */}
            <div className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-green-700">
                Para ti, Productor
              </h3>
              <p className="mt-4 text-gray-600">
                Te proporcionamos un canal de venta directa, visibilidad y las herramientas para que gestiones tus ventas sin complicaciones. Nosotros nos encargamos de la tecnología y la logística para que tú te enfoques en producir alimentos excepcionales.
              </p>
            </div>

          </div>
        </div>

        {/* --- Nuestros Valores --- */}
        <div className="mt-20">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight text-center">
                Nuestros Valores
            </h2>
            <div className="mt-12 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
                
                <div className="text-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
                        {/* Icono de confianza */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-900">Confianza y Transparencia</h3>
                    <p className="mt-2 text-base text-gray-500">Verificamos a cada productor y te contamos su historia. Sin secretos.</p>
                </div>

                <div className="text-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
                        {/* Icono de calidad */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-12v4m-2-2h4m5 4v4m-2-2h4M17 3l4 4M5 21l4-4M17 21l-4-4M5 3l4 4" /></svg>
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-900">Calidad y Autenticidad</h3>
                    <p className="mt-2 text-base text-gray-500">Priorizamos el sabor genuino, la frescura y los productos de temporada.</p>
                </div>

                <div className="text-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
                        {/* Icono de justicia */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-900">Justicia y Equidad</h3>
                    <p className="mt-2 text-base text-gray-500">Un precio justo que remunera dignamente el trabajo del sector primario.</p>
                </div>

                <div className="text-center">
                    <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
                        {/* Icono de comunidad */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    </div>
                    <h3 className="mt-5 text-lg font-medium text-gray-900">Comunidad y Sostenibilidad</h3>
                    <p className="mt-2 text-base text-gray-500">Fortalecemos la economía local y apostamos por un futuro más verde.</p>
                </div>

            </div>
        </div>
        
        {/* --- Cierre / Llamada a la acción final --- */}
        <div className="mt-20 text-center">
            <p className="text-2xl font-bold text-gray-800">
                Únete a la revolución de la comida real.
                <span className="block text-green-600">Sé parte de Viradibor.</span>
            </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;