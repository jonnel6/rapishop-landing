/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingCart, Phone, Mail, MapPin, Instagram, Facebook, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const PRODUCTS = [
  {
    id: 1,
    name: "Smartwatch Ultra Series 9",
    price: "S/ 189.00",
    image: "https://picsum.photos/seed/watch/400/400",
    category: "Gadgets"
  },
  {
    id: 2,
    name: "Audífonos Pro Noise Cancelling",
    price: "S/ 120.00",
    image: "https://picsum.photos/seed/audio/400/400",
    category: "Audio"
  },
  {
    id: 3,
    name: "Teclado Mecánico RGB",
    price: "S/ 245.00",
    image: "https://picsum.photos/seed/keyboard/400/400",
    category: "Gaming"
  },
  {
    id: 4,
    name: "Cargador 65W GaN Fast Charge",
    price: "S/ 85.00",
    image: "https://picsum.photos/seed/charger/400/400",
    category: "Accesorios"
  },
  {
    id: 5,
    name: "Mouse Gamer Ergonómico",
    price: "S/ 95.00",
    image: "https://picsum.photos/seed/mouse/400/400",
    category: "Gaming"
  },
  {
    id: 6,
    name: "Powerbank 20000mAh",
    price: "S/ 110.00",
    image: "https://picsum.photos/seed/powerbank/400/400",
    category: "Accesorios"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900">
      {/* STICKY HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="font-bold text-sm md:text-base tracking-tight text-neutral-800">
            IMPORTACIONES RAPISHOP S.A.C / RUC: 20714302324
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#productos" className="hover:text-emerald-600 transition-colors">Productos</a>
            <a href="#nosotros" className="hover:text-emerald-600 transition-colors">Nosotros</a>
            <a href="#contacto" className="hover:text-emerald-600 transition-colors">Contacto</a>
          </nav>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-neutral-100 rounded-full transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-1.5 rounded-full">0</span>
            </button>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* HERO SECTION */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-neutral-900">
          <div className="absolute inset-0 opacity-40">
            <img 
              src="https://picsum.photos/seed/warehouse/1920/1080" 
              alt="Background" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neutral-900/80" />
          
          <div className="relative z-10 text-center px-4 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 uppercase tracking-tighter">
                IMPORTACIONES RAPISHOP S.A.C <br /> 
                <span className="text-emerald-400">RUC: 20714302324</span>
              </h1>
              <p className="text-neutral-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto font-light">
                Tu socio estratégico en importaciones de tecnología y gadgets de última generación. Calidad garantizada al mejor precio del mercado.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="#productos" 
                  className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Ver Catálogo <ArrowRight size={20} />
                </a>
                <a 
                  href="#contacto" 
                  className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl backdrop-blur-sm transition-all border border-white/20"
                >
                  Contáctanos
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PRODUCTS GRID */}
        <section id="productos" className="py-24 max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2">Nuestros Productos</h2>
              <p className="text-neutral-500">Selección exclusiva de importación directa.</p>
            </div>
            <div className="flex gap-2">
              {['Todos', 'Gadgets', 'Audio', 'Gaming', 'Accesorios'].map((cat) => (
                <button 
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    cat === 'Todos' ? 'bg-neutral-900 text-white' : 'bg-white border border-neutral-200 hover:border-neutral-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-neutral-600 border border-neutral-100">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} className="fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-xs text-neutral-400 ml-1">(4.9)</span>
                  </div>
                  <h3 className="font-bold text-lg mb-1 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-black text-neutral-900">{product.price}</span>
                    <button className="p-3 bg-neutral-900 text-white rounded-xl hover:bg-emerald-600 transition-colors">
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contacto" className="bg-neutral-100 py-24">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-6 tracking-tight">¿Tienes alguna duda?</h2>
              <p className="text-neutral-600 text-lg mb-10">
                Estamos aquí para ayudarte. Contáctanos por cualquiera de nuestros canales oficiales.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <Phone className="text-emerald-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Teléfono / WhatsApp</h4>
                    <p className="text-neutral-500">+51 963 151 300</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <Mail className="text-emerald-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Correo Electrónico</h4>
                    <p className="text-neutral-500">jhinsatalayabustamante@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <MapPin className="text-emerald-500" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Oficina Principal</h4>
                    <p className="text-neutral-500">Av. Alcanfores 123, Lima, Perú</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-neutral-200">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Nombre</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="Tu nombre" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="tu@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-neutral-500">Mensaje</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all" placeholder="¿En qué podemos ayudarte?"></textarea>
                </div>
                <button className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-200">
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-neutral-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-xl font-black mb-6 tracking-tighter uppercase">
                IMPORTACIONES RAPISHOP S.A.C
              </h3>
              <p className="text-neutral-400 max-w-sm mb-6">
                Líderes en la importación de gadgets y tecnología. RUC: 20714302324. Comprometidos con la innovación y el servicio al cliente.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"><Instagram size={20} /></a>
                <a href="#" className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-sm tracking-widest text-emerald-400">Links</h4>
              <ul className="space-y-4 text-neutral-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Inicio</a></li>
                <li><a href="#productos" className="hover:text-white transition-colors">Productos</a></li>
                <li><a href="#nosotros" className="hover:text-white transition-colors">Nosotros</a></li>
                <li><a href="#contacto" className="hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-sm tracking-widest text-emerald-400">Legal</h4>
              <ul className="space-y-4 text-neutral-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Políticas de Privacidad</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Libro de Reclamaciones</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-neutral-500 text-xs">
            © 2026 IMPORTACIONES RAPISHOP S.A.C. Todos los derechos reservados. RUC: 20714302324
          </div>
        </div>
      </footer>
    </div>
  );
}
