'use client';

import { siteConfig } from "@/app/config/site";
import { WhatsAppButton } from "../ui/WhatsAppButton";
import { PhoneIcon, EnvelopeIcon, ClockIcon, MapPinIcon } from "@heroicons/react/24/outline";

export const ContactSection = () => {
    return (
        <section className="bg-gradient-to-b from-gray-50 to-white py-24" id="contacto">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block px-4 py-2 rounded-full bg-green-100 text-green-800 font-semibold text-sm mb-4">
                        Contáctanos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                        ¿Listo para hacer tu pedido?
                    </h2>
                    <p className="text-lg text-gray-600">
                        Estamos disponibles para atenderte. Contáctanos por tu medio preferido
                    </p>
                </div>

                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                        {/* Contact Cards */}
                        <div className="space-y-6">
                            {/* Phone */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-green-200 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <PhoneIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Teléfono</h3>
                                        <p className="text-gray-600 mb-3">Llámanos directamente para pedidos urgentes</p>
                                        <a
                                            href={`tel:${siteConfig.contact.telefono}`}
                                            className="inline-block text-lg font-bold text-green-600 hover:text-green-700"
                                        >
                                            {siteConfig.contact.telefono}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-blue-200 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <EnvelopeIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
                                        <p className="text-gray-600 mb-3">Escríbenos para cotizaciones y consultas</p>
                                        <a
                                            href={`mailto:${siteConfig.contact.email}`}
                                            className="inline-block text-lg font-bold text-blue-600 hover:text-blue-700 break-all"
                                        >
                                            {siteConfig.contact.email}
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Schedule */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-amber-200 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <ClockIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Horario de Atención</h3>
                                        <p className="text-gray-700 font-semibold">{siteConfig.contact.horario}</p>
                                        <p className="text-sm text-red-600 mt-1">Domingos cerrado</p>
                                    </div>
                                </div>
                            </div>

                            {/* Address */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-red-200 transition-all">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <MapPinIcon className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">Dirección</h3>
                                        <p className="text-gray-700">{siteConfig.contact.direccion}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl flex flex-col justify-center">
                            <div className="text-center mb-8">
                                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                                    </svg>
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                                    ¡Cotiza por WhatsApp!
                                </h3>
                                <p className="text-lg opacity-90 mb-8">
                                    Respuesta inmediata a todas tus consultas. Nuestro equipo está listo para ayudarte.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <WhatsAppButton
                                    message="¡Hola! Quiero hacer un pedido de huevos para mi negocio."
                                    className="w-full text-lg py-4 px-8 bg-white text-green-600 font-bold rounded-xl hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                                >
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                                    </svg>
                                    Chatear Ahora
                                </WhatsAppButton>

                                <a
                                    href={`tel:${siteConfig.contact.telefono}`}
                                    className="w-full text-lg py-4 px-8 bg-white/20 backdrop-blur-sm text-white font-bold rounded-xl hover:bg-white/30 transition-all border-2 border-white/50 flex items-center justify-center gap-2"
                                >
                                    <PhoneIcon className="w-6 h-6" />
                                    Llamar Ahora
                                </a>
                            </div>

                            <div className="mt-8 text-center text-sm opacity-75">
                                <p>Tiempo promedio de respuesta: 5 minutos</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};