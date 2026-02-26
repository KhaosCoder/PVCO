/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Droplets, 
  Filter, 
  CheckCircle2, 
  Truck, 
  BadgePercent, 
  UserCheck, 
  Container, 
  FileText, 
  GraduationCap,
  Phone,
  Mail,
  MapPin,
  ChevronRight
} from "lucide-react";

export default function App() {
  const benefits = [
    { icon: <CheckCircle2 className="w-6 h-6 text-lime-600" />, text: "Productos de calidad certificada" },
    { icon: <Truck className="w-6 h-6 text-sky-600" />, text: "Entregas a domicilio" },
    { icon: <BadgePercent className="w-6 h-6 text-lime-600" />, text: "Precios competitivos y flexibles" },
    { icon: <UserCheck className="w-6 h-6 text-sky-600" />, text: "Atención personalizada" },
    { icon: <Container className="w-6 h-6 text-lime-600" />, text: "Tanques y dispensadores en comodato" },
    { icon: <FileText className="w-6 h-6 text-sky-600" />, text: "Crédito por medio de contrato (sujeto a revisión)" },
    { icon: <GraduationCap className="w-6 h-6 text-lime-600" />, text: "Capacitación de personal para el manejo del producto" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-900 selection:bg-sky-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img 
                src="/logo_nacho.jpeg" 
                alt="P & V Co Logo" 
                className="h-12 w-auto object-contain"
                onError={(e) => {
                  // Fallback if logo is missing
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/pvco/200/200";
                }}
              />
              <div className="hidden sm:block">
                <span className="text-xl font-bold tracking-tight text-slate-700">P & V Co</span>
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold leading-none">Diesel Additives</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a 
                href="#contacto" 
                className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Contacto</span>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section 
          id="inicio"
          className="relative min-h-[600px] flex items-center justify-center bg-slate-900"
        >
          {/* Background Image */}
          <img 
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1920" 
            alt="Background" 
            className="absolute inset-0 w-full h-full object-cover opacity-40 z-0"
            style={{ minHeight: '600px' }}
          />
          
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/60 z-1" />

          {/* Content Layer */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-8xl font-black text-white tracking-tight mb-8 drop-shadow-2xl">
                Potencia y Eficiencia para tus <span className="text-lime-400">Unidades</span>
              </h1>
              <p className="text-lg md:text-2xl text-slate-100 max-w-3xl mx-auto mb-12 leading-relaxed font-bold drop-shadow-lg">
                Especialistas en soluciones integrales para el transporte. Calidad certificada en aditivos y filtración para mantener tu flota en movimiento.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <a href="#productos" className="bg-lime-500 hover:bg-lime-400 text-slate-950 px-10 py-5 rounded-2xl font-bold shadow-2xl transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3 text-lg">
                  Ver Productos <ChevronRight className="w-6 h-6" />
                </a>
                <a href="#nosotros" className="bg-white/10 backdrop-blur-xl text-white border-2 border-white/20 px-10 py-5 rounded-2xl font-bold shadow-xl hover:bg-white/20 transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center text-lg">
                  Sobre Nosotros
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Products Section */}
        <section id="productos" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Nuestros Productos Estrella</h2>
              <div className="h-1.5 w-20 bg-lime-500 mx-auto rounded-full" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Product 1: DEF */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-sky-100 rounded-2xl flex items-center justify-center mb-6">
                  <Droplets className="w-8 h-8 text-sky-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Servicios de urea DEF</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Nuestra solución de urea grado automotriz de alta pureza ayuda a reducir las emisiones de NOx y protege el sistema SCR de tus motores diesel modernos.
                </p>
                <ul className="space-y-3 text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500" /> Cumple con norma ISO 22241</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500" /> Máxima pureza garantizada</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-sky-500" /> Disponible en diversos formatos</li>
                </ul>
              </motion.div>

              {/* Product 2: Donaldson Filters */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-lime-100 rounded-2xl flex items-center justify-center mb-6">
                  <Filter className="w-8 h-8 text-lime-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Filtros Donaldson</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Tecnología de filtración líder en el mundo para aire, combustible y aceite. Protege tus motores contra contaminantes y extiende su vida útil.
                </p>
                <ul className="space-y-3 text-sm text-slate-700 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-lime-500" /> Eficiencia de filtración superior</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-lime-500" /> Reducción de costos de mantenimiento</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-lime-500" /> Amplia gama para todo tipo de unidades</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="nosotros" className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
             <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0 100 L100 0 L100 100 Z" fill="currentColor" />
             </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">¿Por qué elegir <span className="text-lime-400">P & V Co</span>?</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Nos comprometemos con la operatividad de tu negocio, ofreciendo no solo productos, sino soluciones estratégicas y financieras.
              </p>
            </div>
            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="mt-1">{benefit.icon}</div>
                  <span className="text-slate-200 font-medium">{benefit.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-24 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">¿Listo para optimizar tu flota?</h2>
            <p className="text-slate-600 mb-10 text-lg">
              Contáctanos hoy mismo para recibir una cotización personalizada o más información sobre nuestros planes de crédito y comodato.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="tel:+520000000000" className="flex items-center gap-3 text-slate-700 hover:text-sky-600 transition-colors font-semibold text-lg">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                +52 (000) 000-0000
              </a>
              <a href="mailto:contacto@pvco.mx" className="flex items-center gap-3 text-slate-700 hover:text-sky-600 transition-colors font-semibold text-lg">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                contacto@pvco.mx
              </a>
            </div>
            <div className="mt-12 p-8 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col items-center">
              <MapPin className="w-8 h-8 text-slate-400 mb-4" />
              <p className="text-slate-500 font-medium">Servicio en todo México</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img 
              src="/logo_nacho.jpeg" 
              alt="P & V Co Logo" 
              className="h-8 w-auto grayscale opacity-50"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://picsum.photos/seed/pvco-footer/100/100";
              }}
            />
            <span className="text-slate-400 font-semibold tracking-tight">P & V Co</span>
          </div>
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} P & V Co Diesel Additives. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-600 text-sm font-medium">Aviso de Privacidad</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 text-sm font-medium">Términos y Condiciones</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
