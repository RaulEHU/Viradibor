"use client"
import Link from 'next/link';
import React, { useState } from 'react';

// Un componente de icono simple como placeholder.
const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-green-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const TarifsPage = () => {
  // Estado para el toggle (Opcional, pero muy visual)
  const [isProductorView, setIsProductorView] = useState(false);

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        
        {/* --- Cabecera --- */}
        <div className="text-center">
          <h1 className="text-base font-semibold text-green-600 tracking-wide uppercase">
            Tarifas Viradibor
          </h1>
          <p className="mt-1 text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Un modelo justo para un comercio justo.
          </p>
          <p className="max-w-3xl mt-5 mx-auto text-xl text-gray-500">
            Nuestra estructura de precios es tan transparente como el origen de nuestros productos. Sin costes ocultos ni sorpresas, solo un modelo diseñado para beneficiar a quienes producen y a quienes consumen.
          </p>
        </div>

        {/*Toggle para cambiar de vista*/}
        <div className="flex justify-center mt-16">
          <div className="relative flex items-center p-1 bg-gray-200 rounded-full">
            <button
              onClick={() => setIsProductorView(false)}
              className={`w-full px-8 py-2 text-sm font-medium rounded-full transition-colors duration-300 focus:outline-none ${!isProductorView ? 'text-white' : 'text-gray-600'}`}
            >
              Para Consumidores
            </button>
            <button
              onClick={() => setIsProductorView(true)}
              className={`w-full px-8 py-2 text-sm font-medium rounded-full transition-colors duration-300 focus:outline-none ${isProductorView ? 'text-white' : 'text-gray-600'}`}
            >
              Para Productores
            </button>
            <span
              className={`absolute top-1 bottom-1 bg-green-600 rounded-full shadow-md transition-transform duration-300 ${isProductorView ? 'transform translate-x-full' : 'transform translate-x-0'}`}
              style={{ width: 'calc(50% - 4px)', left: '4px' }}
            ></span>
          </div>
        </div>

        {/* --- Contenido de las Tarifas (cambia según el toggle) --- */}
        <div className="mt-12">
          
          {/* VISTA PARA CONSUMIDORES */}
          {!isProductorView && (
            <div className="animate-fade-in">
              <div className="max-w-4xl mx-auto bg-gray-50 p-10 rounded-xl shadow-lg border border-gray-200">
                <h2 className="text-3xl font-extrabold text-center text-gray-900">
                  Precios claros, sin sorpresas
                </h2>
                <p className="text-center mt-4 text-gray-600">Tu compra en Viradibor se compone de dos elementos sencillos:</p>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-lg border">
                    <h3 className="text-lg font-semibold text-green-700">1. El Precio del Producto</h3>
                    <p className="mt-2 text-gray-500">
                      El precio que ves en cada artículo es el que ha fijado directamente el productor. Esto garantiza que recibe una remuneración justa por su trabajo.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg border">
                    <h3 className="text-lg font-semibold text-green-700">2. Coste de Envío</h3>
                    <p className="mt-2 text-gray-500">
                      Un coste transparente para cubrir la logística de llevar los productos frescos desde su origen hasta tu puerta, con el máximo cuidado y rapidez.
                    </p>
                  </div>
                </div>
                <p className="text-center mt-8 text-sm text-gray-500">
                  Pagas por calidad y comodidad, sabiendo que la mayor parte de tu dinero va directamente a quien lo ha producido.
                </p>
              </div>
            </div>
          )}

          {/* VISTA PARA PRODUCTORES */}
          {isProductorView && (
            <div className="animate-fade-in">
              <div className="max-w-4xl mx-auto bg-green-50 p-10 rounded-xl shadow-lg border border-green-200">
                <h2 className="text-3xl font-extrabold text-center text-gray-900">
                  Tu socio, no tu intermediario
                </h2>
                <p className="text-center mt-4 text-gray-600">Unirse a Viradibor es gratuito. Sin cuotas de alta ni de mantenimiento. Nuestro modelo se basa en el éxito compartido.</p>
                
                <div className="mt-8 bg-white p-8 rounded-lg border text-center">
                  <p className="text-gray-500">Comisión por venta</p>
                  <p className="text-5xl font-extrabold text-green-600 my-2">X%*</p>
                  <p className="text-gray-500">Solo sobre las ventas realizadas</p>
                </div>

                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-center text-gray-800">Esta comisión nos permite ofrecerte:</h3>
                  <ul className="mt-4 space-y-3">
                    <li className="flex items-start"><CheckCircleIcon /><span><strong>Plataforma Tecnológica:</strong> Tu tienda online en nuestra web y app.</span></li>
                    <li className="flex items-start"><CheckCircleIcon /><span><strong>Visibilidad y Marketing:</strong> Promoción a una comunidad de clientes interesados.</span></li>
                    <li className="flex items-start"><CheckCircleIcon /><span><strong>Gestión de Pagos Segura:</strong> Nos encargamos de todo el proceso de cobro.</span></li>
                    <li className="flex items-start"><CheckCircleIcon /><span><strong>Coordinación Logística:</strong> Organizamos la recogida de los pedidos en tu explotación.</span></li>
                    <li className="flex items-start"><CheckCircleIcon /><span><strong>Soporte Dedicado:</strong> Un equipo a tu disposición para ayudarte a crecer.</span></li>
                  </ul>
                </div>
                <p className="text-center mt-8 text-sm text-gray-500">
                  *Ponte en contacto para conocer los detalles. Nuestro lema es: si tú no vendes, nosotros no ganamos. Así de simple.
                </p>
              </div>
            </div>
          )}
        </div>
        
        {/* --- Cierre  */}
        <div className="mt-20 text-center">
            <h2 className="text-2xl font-bold text-gray-800">¿Listo para empezar a vender o a comprar de forma diferente?</h2>
            <Link 
              href="/contacto" // Cambia esto por tu ruta de contacto
              className="mt-6 inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-green-700 transition-colors duration-300 shadow-lg"
            >
              Contacta con nosotros
            </Link>
        </div>
      </div>
    </div>
  );
};

export default TarifsPage;