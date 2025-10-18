'use client';

import { StarIcon } from '@heroicons/react/24/solid';

const testimonials = [
  {
    name: 'Ana Gómez',
    role: 'Chef Ejecutiva',
    company: 'Restaurante Sabor Capital',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    comment: 'La calidad de los huevos es insuperable y la entrega siempre es puntual. Llevamos 3 años trabajando con DistriHuevos Pro y nunca nos han fallado. Son nuestro proveedor de confianza.',
    rating: 5,
  },
  {
    name: 'Carlos Ruiz',
    role: 'Propietario',
    company: 'Panadería Delipan',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704e',
    comment: 'Desde que trabajamos con ellos, hemos optimizado nuestros costos sin sacrificar calidad. El servicio al cliente es excelente y siempre están dispuestos a ayudar.',
    rating: 5,
  },
  {
    name: 'Lucía Fernández',
    role: 'Gerente de Compras',
    company: 'Hotel Confort Plaza',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704f',
    comment: 'La flexibilidad en los pedidos y la frescura de los productos hacen que Distri Huevos Pro sea un aliado estratégico para nuestro hotel. Altamente recomendados.',
    rating: 5,
  },
  {
    name: 'Miguel Ángel Torres',
    role: 'Chef Pastelero',
    company: 'Pastelería Dulce Arte',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704g',
    comment: 'Los huevos orgánicos que nos proveen son excepcionales. Nuestros clientes notan la diferencia en la calidad de nuestros productos. Excelente relación calidad-precio.',
    rating: 5,
  },
  {
    name: 'Patricia Moreno',
    role: 'Administradora',
    company: 'Cafetería Central',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704h',
    comment: 'Atencion personalizada y productos frescos siempre. El equipo de DistriHuevos Pro entiende las necesidades de los pequeños negocios. Muy satisfecha con el servicio.',
    rating: 5,
  },
  {
    name: 'Jorge Ramírez',
    role: 'Jefe de Cocina',
    company: 'Restaurante La Estancia',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704i',
    comment: 'Calidad consistente pedido tras pedido. Los huevos jumbo son perfectos para nuestro menú de desayunos. La entrega en 24 horas es un gran diferenciador.',
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonios" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-amber-100 text-amber-800 font-semibold text-sm mb-4">
            Testimonios
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-gray-600">
            Más de 500 negocios confían en nosotros para su suministro diario de huevos frescos
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                  </svg>
                </div>
              </div>

              {/* Rating */}
              <div className="flex mb-4 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                &quot;{testimonial.comment}&quot;
              </p>

              {/* Author Info */}
              <div className="flex items-center pt-6 border-t border-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full mr-4 border-2 border-amber-200 shadow-md"
                />
                <div>
                  <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-amber-600 font-semibold">{testimonial.company}</p>
                </div>
              </div>

              {/* Verified Badge */}
              <div className="absolute top-4 right-4">
                <div className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  Cliente Verificado
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">4.9/5</div>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon key={i} className="h-6 w-6 text-yellow-300" />
                  ))}
                </div>
                <p className="text-sm opacity-90">Calificación Promedio</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
                <p className="text-sm opacity-90">Clientes Satisfechos</p>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
                <p className="text-sm opacity-90">Tasa de Recompra</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

