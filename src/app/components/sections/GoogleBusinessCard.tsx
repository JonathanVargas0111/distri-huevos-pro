'use client';

import { StarIcon, MapPinIcon, ClockIcon, PhoneIcon } from "@heroicons/react/24/solid";
import { MapIcon } from "@heroicons/react/24/outline";

export const GoogleBusinessCard = () => {
    return (
        <section className="bg-white py-24" id="ubicacion">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-800 font-semibold text-sm mb-4">
                        Encuéntranos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                        Visítanos o Contáctanos
                    </h2>
                    <p className="text-lg text-gray-600">
                        Estamos ubicados en el corazón de Bogotá, listos para atender tus pedidos
                    </p>
                </div>

                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Google Business Card */}
                        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-8 border border-gray-100">
                            {/* Header with Google Colors */}
                            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                                    </svg>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900">DistriHuevos Pro</h3>
                                    <p className="text-sm text-gray-500">Distribuidora de Huevos</p>
                                </div>
                                <div className="flex items-center gap-1 bg-blue-50 px-3 py-2 rounded-lg">
                                    <svg className="w-5 h-5 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
                                    </svg>
                                    <span className="text-sm font-semibold text-blue-600">Google</span>
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="mb-6">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="flex">
                                        {[...Array(5)].map((_, i) => (
                                            <StarIcon key={i} className="w-6 h-6 text-yellow-400" />
                                        ))}
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900">4.9</span>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Basado en <span className="font-semibold">127 reseñas</span> de Google
                                </p>
                            </div>

                            {/* Business Info */}
                            <div className="space-y-4 mb-8">
                                <div className="flex items-start gap-3">
                                    <MapPinIcon className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-gray-900">Dirección</p>
                                        <p className="text-gray-600">Calle 123 #45-67, Bogotá, Colombia</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <PhoneIcon className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-gray-900">Teléfono</p>
                                        <a href="tel:+573123456789" className="text-blue-600 hover:underline">
                                            +57 312 345 6789
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <ClockIcon className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-gray-900">Horario</p>
                                        <p className="text-gray-600">Lun - Sáb: 7:00 AM - 5:00 PM</p>
                                        <p className="text-sm text-red-600">Domingos cerrado</p>
                                    </div>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="space-y-3">
                                <a
                                    href="https://www.google.com/maps"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                                >
                                    <MapIcon className="w-5 h-5" />
                                    Ver en Google Maps
                                </a>
                                <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-300 hover:bg-gray-50 transition-all">
                                    <StarIcon className="w-5 h-5 text-yellow-400" />
                                    Escribir una reseña
                                </button>
                            </div>

                            {/* Note */}
                            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                                <p className="text-sm text-amber-800">
                                    <strong>Nota:</strong> La tarjeta de Google Business estará completamente integrada una vez que se configure tu perfil de empresa en Google.
                                </p>
                            </div>
                        </div>

                        {/* Map Placeholder / Recent Reviews */}
                        <div className="space-y-6">
                            {/* Map Placeholder */}
                            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg h-64 relative">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center">
                                        <MapIcon className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                                        <p className="text-gray-500 font-semibold">Mapa de Google</p>
                                        <p className="text-sm text-gray-400">Se mostrará aquí cuando configures tu ubicación</p>
                                    </div>
                                </div>
                                {/* You can replace this with actual Google Maps embed later */}
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127334.69857104064!2d-74.15344805!3d4.6486259!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9bfd2da6cb29%3A0x239d635520a33914!2sBogot%C3%A1%2C%20Colombia!5e0!3m2!1ses!2sus!4v1234567890"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="opacity-50"
                                ></iframe>
                            </div>

                            {/* Recent Reviews Preview */}
                            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <StarIcon className="w-5 h-5 text-yellow-400" />
                                    Reseñas Recientes
                                </h4>
                                <div className="space-y-4">
                                    {[
                                        { name: "María López", rating: 5, comment: "Excelente calidad y servicio. Muy recomendado para negocios.", date: "Hace 2 días" },
                                        { name: "Carlos Mendez", rating: 5, comment: "Siempre puntuales con las entregas. Los mejores huevos de Bogotá.", date: "Hace 1 semana" },
                                        { name: "Ana Torres", rating: 5, comment: "Llevamos años comprando aquí, nunca nos han fallado.", date: "Hace 2 semanas" }
                                    ].map((review, idx) => (
                                        <div key={idx} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                                    {review.name.charAt(0)}
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-semibold text-sm text-gray-900">{review.name}</p>
                                                    <div className="flex items-center gap-1">
                                                        {[...Array(review.rating)].map((_, i) => (
                                                            <StarIcon key={i} className="w-3 h-3 text-yellow-400" />
                                                        ))}
                                                        <span className="text-xs text-gray-500 ml-1">{review.date}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-600 pl-10">{review.comment}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
