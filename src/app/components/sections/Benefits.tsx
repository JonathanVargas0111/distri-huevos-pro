'use client';

import { siteConfig } from "@/app/config/site";
import {
    TruckIcon,
    ShieldCheckIcon,
    ChartBarIcon,
    CurrencyDollarIcon,
    UserGroupIcon,
    SparklesIcon
} from "@heroicons/react/24/outline";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    truck: TruckIcon,
    badge: ShieldCheckIcon,
    chart: ChartBarIcon,
    money: CurrencyDollarIcon,
    support: UserGroupIcon,
    fresh: SparklesIcon,
};

export const Benefits = () => {
    return (
        <section className="bg-gradient-to-b from-gray-50 to-white py-24" id="beneficios">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-800 font-semibold text-sm mb-4">
                        Ventajas Competitivas
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                        ¿Por Qué Elegirnos?
                    </h2>
                    <p className="text-lg text-gray-600">
                        Somos el aliado estratégico que tu negocio necesita para crecer con productos de calidad
                    </p>
                </div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {siteConfig.benefits.map((benefit, index) => {
                        const IconComponent = iconMap[benefit.icon] || SparklesIcon;

                        return (
                            <div
                                key={index}
                                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-amber-200 transform hover:-translate-y-1"
                            >
                                {/* Icon Container */}
                                <div className="mb-6 relative">
                                    <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                        <IconComponent className="w-8 h-8 text-white" />
                                    </div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-amber-600 transition-colors">
                                    {benefit.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Trust Badge Section */}
                <div className="mt-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-12 text-white shadow-2xl">
                    <div className="max-w-4xl mx-auto text-center">
                        <h3 className="text-3xl md:text-4xl font-bold mb-6">
                            Garantía de Satisfacción 100%
                        </h3>
                        <p className="text-xl mb-8 opacity-90">
                            Si no estás satisfecho con la calidad de nuestros productos,
                            te devolvemos tu dinero. Sin preguntas, sin complicaciones.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6 text-center">
                            <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-xl">
                                <div className="text-3xl font-bold">15+</div>
                                <div className="text-sm opacity-90">Años en el Mercado</div>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-xl">
                                <div className="text-3xl font-bold">500+</div>
                                <div className="text-sm opacity-90">Clientes Activos</div>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm px-6 py-4 rounded-xl">
                                <div className="text-3xl font-bold">98%</div>
                                <div className="text-sm opacity-90">Satisfacción</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};