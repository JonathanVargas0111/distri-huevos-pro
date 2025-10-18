'use client';

import { siteConfig } from "@/app/config/site";
import { WhatsAppButton } from "../ui/WhatsAppButton";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

export const ProductsGrid = () => {
    return (
        <section className="bg-gradient-to-b from-white to-gray-50 py-24" id="productos">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-800 font-semibold text-sm mb-4">
                        Catálogo de Productos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                        Productos Premium para tu Negocio
                    </h2>
                    <p className="text-lg text-gray-600">
                        Ofrecemos una amplia variedad de huevos frescos de la más alta calidad,
                        certificados y listos para entrega inmediata.
                    </p>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {siteConfig.products.map((product, index) => (
                        <div
                            key={product.title}
                            className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 hover:border-amber-200"
                        >
                            {/* Product Icon/Badge */}
                            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-3xl shadow-lg transform group-hover:scale-110 transition-transform">
                                {product.icon}
                            </div>

                            {/* Popular Badge (for first product) */}
                            {index === 0 && (
                                <div className="absolute -top-3 left-4">
                                    <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                        MÁS POPULAR
                                    </span>
                                </div>
                            )}

                            <div className="mb-4">
                                <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-amber-600 transition-colors">
                                    {product.title}
                                </h3>
                                <p className="text-gray-600 mb-6 leading-relaxed min-h-[80px]">
                                    {product.description}
                                </p>
                            </div>

                            {/* Features List */}
                            <div className="mb-6 space-y-2">
                                {product.features.map((feature, idx) => (
                                    <div key={idx} className="flex items-start gap-2">
                                        <CheckCircleIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                        <span className="text-sm text-gray-700">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <WhatsAppButton
                                message={siteConfig.whatsappMessages[product.messageType]}
                                className="w-full text-sm py-3 px-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                            >
                                Solicitar Cotización
                            </WhatsAppButton>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <p className="text-gray-600 mb-4">
                        ¿No encuentras lo que buscas? Contáctanos para pedidos especiales
                    </p>
                    <WhatsAppButton
                        message="Hola, necesito información sobre un pedido especial de huevos."
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition-all shadow-lg"
                    >
                        Consultar Pedido Especial
                    </WhatsAppButton>
                </div>
            </div>
        </section>
    );
};