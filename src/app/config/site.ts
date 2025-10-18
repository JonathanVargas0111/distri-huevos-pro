export type ProductType = "huevoAA" | "huevoOrganico" | "huevoJumbo" | "huevoCodorniz";

export const siteConfig = {
  name: "DistriHuevos Pro",
  description: "Distribución mayorista de huevos frescos de alta calidad para tu negocio en Bogotá.",
  navItems: [
    { label: "Inicio", href: "/" },
    { label: "Productos", href: "#productos" },
    { label: "Beneficios", href: "#beneficios" },
    { label: "Testimonios", href: "#testimonios" },
    { label: "Contacto", href: "#contacto" }
  ],
  contact: {
    whatsapp: "573123456789", // Reemplazar con número real
    telefono: "+57 312 345 6789",
    email: "ventas@distrihuevospro.com",
    direccion: "Calle 123 #45-67, Bogotá",
    horario: "Lunes a Sábado: 7:00 AM - 5:00 PM"
  },
  whatsappMessages: {
    huevoAA: "¡Hola! Estoy interesado en los Huevos Clase AA. ¿Podrían darme información sobre precios y disponibilidad?",
    huevoOrganico: "Buenos días, quiero consultar precios y disponibilidad de huevos orgánicos para mi negocio.",
    huevoJumbo: "Necesito cotización para huevos jumbo. ¿Cuál es el mínimo de compra y el precio por cubeta?",
    huevoCodorniz: "Solicito información sobre huevos de codorniz para mi restaurante. ¿Tienen disponibilidad inmediata?"
  },
  products: [
    {
      title: "Huevos Clase AA",
      description: "Huevos frescos de primera calidad, tamaño estándar. Perfectos para panaderías, restaurantes y comercios. Empaque de 30 unidades por cubeta.",
      features: ["Clase AA certificada", "Empaque de 30 unidades", "Frescura garantizada"],
      messageType: "huevoAA" as ProductType,
      icon: "🥚"
    },
    {
      title: "Huevos Orgánicos",
      description: "Producidos de forma natural, sin antibióticos ni químicos. Ideales para negocios enfocados en alimentación saludable y consciente.",
      features: ["100% orgánicos", "Sin químicos", "De gallinas libres"],
      messageType: "huevoOrganico" as ProductType,
      icon: "🌿"
    },
    {
      title: "Huevos Jumbo",
      description: "Tamaño extra grande, ideales para hoteles, restaurantes de alto volumen y preparaciones especiales que requieren mayor rendimiento.",
      features: ["Tamaño XL", "Mayor rendimiento", "Ideal para hoteles"],
      messageType: "huevoJumbo" as ProductType,
      icon: "🥚"
    },
    {
      title: "Huevos de Codorniz",
      description: "Productos gourmet para restaurantes especializados, cocteles y platos de alta cocina. Presentaciones personalizadas según necesidad.",
      features: ["Producto gourmet", "Alta cocina", "Presentación premium"],
      messageType: "huevoCodorniz" as ProductType,
      icon: "🐦"
    }
  ],
  benefits: [
    {
      title: "Entrega Express 24h",
      description: "Garantizamos entregas rápidas en menos de 24 horas en Bogotá y alrededores. Tu negocio nunca se queda sin producto.",
      icon: "truck"
    },
    {
      title: "Calidad Certificada",
      description: "Trabajamos solo con granjas certificadas que cumplen los más altos estándares de calidad y bioseguridad.",
      icon: "badge"
    },
    {
      title: "Pedidos Flexibles",
      description: "Mínimos de compra adaptados a tu negocio. Desde pequeños comercios hasta grandes cadenas hoteleras.",
      icon: "chart"
    },
    {
      title: "Precios Competitivos",
      description: "Mejores precios del mercado gracias a nuestra relación directa con productores. Descuentos por volumen disponibles.",
      icon: "money"
    },
    {
      title: "Atención Personalizada",
      description: "Equipo dedicado que entiende las necesidades de tu negocio. Asesoría profesional en cada pedido.",
      icon: "support"
    },
    {
      title: "Frescura Garantizada",
      description: "Productos frescos directamente desde la granja. Garantía de calidad en cada entrega o te devolvemos tu dinero.",
      icon: "fresh"
    }
  ],
  stats: [
    { value: "500+", label: "Clientes Satisfechos" },
    { value: "15 Años", label: "de Experiencia" },
    { value: "24/7", label: "Atención al Cliente" },
    { value: "100%", label: "Frescura Garantizada" }
  ]
};