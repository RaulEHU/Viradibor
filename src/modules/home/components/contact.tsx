// src/components/pages/ContactoPage.tsx

import React from 'react';

// Iconos como componentes (recomiendo usar react-icons o heroicons)
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
);
const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
);

export const Contact = () => {
  return (
    <div className="bg-gray-100">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">

        {/* --- Cabecera --- */}
        <div className="text-center">
          <h1 className="text-base font-semibold text-green-600 tracking-wide uppercase">
            Contacto
          </h1>
          <p className="mt-1 text-4xl font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            Hablemos. Estamos aquí para escucharte.
          </p>
          <p className="max-w-xl mt-5 mx-auto text-xl text-gray-500">
            ¿Tienes una pregunta, una sugerencia o quieres formar parte de Viradibor? No dudes en ponerte en contacto.
          </p>
        </div>

        {/* --- Contenedor principal con grid (Formulario a la izquierda, Info a la derecha) --- */}
        <div className="mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Columna del Formulario (ocupa 2 de 3 columnas en LG) */}
            <div className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Envíanos un mensaje</h2>
              <form action="#" method="POST" className="space-y-6">
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-gray-700">Nombre</label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="nombre"
                      id="nombre"
                      autoComplete="name"
                      className="py-3 px-4 block w-full shadow-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md"
                      placeholder="Tu nombre completo"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <div className="mt-1">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="py-3 px-4 block w-full shadow-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md"
                      placeholder="tu.correo@ejemplo.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="asunto" className="block text-sm font-medium text-gray-700">Asunto</label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="asunto"
                      id="asunto"
                      className="py-3 px-4 block w-full shadow-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md"
                      placeholder="Motivo de tu consulta"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-gray-700">Mensaje</label>
                  <div className="mt-1">
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={4}
                      className="py-3 px-4 block w-full shadow-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md"
                      placeholder="Escribe aquí tu mensaje..."
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-300"
                  >
                    Enviar Mensaje
                  </button>
                </div>
              </form>
            </div>

            {/* Columna de Información Adicional (ocupa 1 de 3 columnas en LG) */}
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                  <MailIcon /> <span className="ml-3">Correo Electrónico</span>
                </h3>
                <div className="mt-4 space-y-2 text-gray-600">
                  <p>
                    <strong>Consultas generales:</strong><br/>
                    <a href="mailto:hola@viradibor.eus" className="text-green-600 hover:underline">hola@viradibor.eus</a>
                  </p>
                  <p>
                    <strong>Nuevos productores:</strong><br/>
                    <a href="mailto:productores@viradibor.eus" className="text-green-600 hover:underline">productores@viradibor.eus</a>
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                  <PhoneIcon /> <span className="ml-3">Teléfono</span>
                </h3>
                <div className="mt-4 space-y-2 text-gray-600">
                  <p>
                    <strong>Atención al Cliente:</strong><br/>
                    <a href="tel:+34000000000" className="text-green-600 hover:underline">[Tu número de teléfono]</a>
                  </p>
                  <p className="text-sm text-gray-500">
                    Lunes a Viernes de 9:00 a 18:00
                  </p>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                 <h3 className="text-xl font-semibold text-gray-800">Síguenos</h3>
                 <div className="mt-4 flex space-x-4">
                    {/* Reemplaza '#' con tus URLs reales y usa iconos SVG reales de una librería */}
                    <a href="#" className="text-gray-400 hover:text-green-600"><span className="sr-only">Instagram</span><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">...</svg></a>
                    <a href="#" className="text-gray-400 hover:text-green-600"><span className="sr-only">Facebook</span><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">...</svg></a>
                    <a href="#" className="text-gray-400 hover:text-green-600"><span className="sr-only">Twitter</span><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">...</svg></a>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;