import type { Metadata } from "next";
import { Lora, Montserrat } from "next/font/google";
import "./styles/globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Distribuidora de Huevos al por Mayor en Bogotá | Distri Huevos Pro",
  description: "Ofrecemos huevos frescos de la más alta calidad para tu negocio en Bogotá. Entrega en 24 horas. ¡Cotiza ahora!",
  keywords: ['distribuidora de huevos bogota', 'huevos al por mayor bogota', 'proveedores de huevos bogota', 'huevos para panaderia bogota', 'huevos para restaurantes bogota'],
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://www.distrihuevospro.com',
    siteName: 'DistriHuevosPro',
    images: [{
      url: '/logo-og.jpg',
      width: 800,
      height: 600,
      alt: 'DistriHuevosPro - Huevos de Calidad',
    }],
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${lora.variable} ${montserrat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "DistriHuevosPro",
              "image": "/logo-schema.jpg",
              "@id": "https://www.distrihuevospro.com",
              "url": "https://www.distrihuevospro.com",
              "telephone": "+571234567890",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Calle 123 #45-67",
                "addressLocality": "Bogotá",
                "addressRegion": "Cundinamarca",
                "postalCode": "110010",
                "addressCountry": "CO"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 4.6534649,
                "longitude": -74.0836453
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "07:00",
                "closes": "17:00"
              },
              "sameAs": [
                "https://www.facebook.com/DistriHuevosPro",
                "https://www.instagram.com/DistriHuevosPro_CO"
              ]
            })
          }}
        />
      </head>
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
