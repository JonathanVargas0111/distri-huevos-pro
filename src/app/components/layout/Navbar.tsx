'use client';

import { siteConfig } from "@/app/config/site";
import Link from "next/link";
import { WhatsAppButton } from "../ui/WhatsAppButton";
import { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-gray-800">
            DistriHuevos
          </Link>

          {/* Menú Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-600 hover:text-green-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <WhatsAppButton message="¡Hola! Quiero más información." className="text-sm py-2 px-4 bg-green-600 text-white font-bold rounded-md hover:bg-green-700 transition-colors" />
          </div>

          {/* Botón de Menú Móvil */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? (
                <XMarkIcon className="h-6 w-6 text-gray-800" />
              ) : (
                <Bars3Icon className="h-6 w-6 text-gray-800" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Panel de Menú Móvil */}
      {isOpen && (
        <div className="md:hidden bg-white h-screen">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-2xl text-gray-800 hover:text-green-600"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <WhatsAppButton message="¡Hola! Quiero más información." className="text-lg py-3 px-6 bg-green-600 text-white font-bold rounded-md hover:bg-green-700 transition-colors" />
          </div>
        </div>
      )}
    </nav>
  );
};