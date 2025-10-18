'use client';

import Image from "next/image";
import { WhatsAppButton } from "../ui/WhatsAppButton";
import heroBg from '../../../../public/images/hero-bg.webp';
import { PhoneIcon, TruckIcon } from "@heroicons/react/24/outline";
import { Navbar } from "../layout/Navbar";

export const HeroSection = () => {
  return (
    <>
      <Navbar />
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-white to-orange-50 pt-16">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #f59e0b 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <Image
          src={heroBg}
          alt="Huevos frescos de campo"
          fill
          className="absolute inset-0 z-0 opacity-10 object-cover"
          priority
        />

        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="max-w-5xl mx-auto">
            {/* Badge */}
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 text-amber-800 font-semibold text-sm">
                <TruckIcon className="w-4 h-4 mr-2" />
                Entrega Express en 24 horas
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 text-center leading-tight">
              Huevos Frescos para tu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                Negocio
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-gray-700 text-center leading-relaxed">
              Distribuidor mayorista de huevos de la más alta calidad en Bogotá.
              Proveemos a restaurantes, panaderías, hoteles y comercios con productos frescos y certificados.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <WhatsAppButton
                message="¡Hola! Quiero cotizar huevos para mi negocio."
                className="text-lg py-4 px-8 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Cotizar por WhatsApp
              </WhatsAppButton>

              <a
                href="tel:+573123456789"
                className="text-lg py-4 px-8 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-50 transition-all border-2 border-gray-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <PhoneIcon className="w-6 h-6" />
                Llamar Ahora
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center shadow-md border border-gray-100">
                <div className="text-3xl font-bold text-amber-600 mb-1">500+</div>
                <div className="text-sm text-gray-600">Clientes Satisfechos</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center shadow-md border border-gray-100">
                <div className="text-3xl font-bold text-amber-600 mb-1">15 Años</div>
                <div className="text-sm text-gray-600">de Experiencia</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center shadow-md border border-gray-100">
                <div className="text-3xl font-bold text-amber-600 mb-1">24h</div>
                <div className="text-sm text-gray-600">Entrega Express</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl text-center shadow-md border border-gray-100">
                <div className="text-3xl font-bold text-amber-600 mb-1">100%</div>
                <div className="text-sm text-gray-600">Frescura Garantizada</div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
      </section>
    </>
  );
};