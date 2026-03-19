'use client'

import { useState, useEffect, useRef } from 'react'
import Script from 'next/script'
import Link from 'next/link'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'
import { 
  Phone, Mail, MapPin, MessageCircle, Calendar, Shield, Award, 
  ChevronDown, Home, Building, Wrench, CheckCircle2, Star, 
  Globe, Quote, ExternalLink, Heart, Hammer, Clock, Users,
  ArrowRight, Menu, X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

// Translation content
const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      testimonial: 'Our Promise',
      contact: 'Contact'
    },
    hero: {
      greeting: 'Welcome to',
      name: 'S NEW ROOF',
      tagline: 'Your Trusted Roofing Partner',
      subtitle: 'Professional Roofing Services for Orange County & LA County Homeowners',
      cta: 'Get Free Inspection',
      ctaSecondary: 'Contact Us'
    },
    about: {
      title: 'About S NEW ROOF',
      subtitle: 'Excellence in Every Project',
      description: 'With over 15 years of experience in the roofing industry, S NEW ROOF is committed to helping homeowners protect their most valuable investment - their home. We deliver quality roofing services with integrity, professionalism, and craftsmanship that stands the test of time.',
      points: [
        'Dedicated to serving Orange County & LA County homeowners',
        'Expert knowledge of roofing solutions for Southern California climate',
        'Committed to honest, transparent communication',
        'Passionate about helping families protect their homes'
      ]
    },
    services: {
      title: 'Our Services',
      subtitle: 'Complete Roofing Solutions for Your Home',
      items: [
        {
          title: 'Roof Installation',
          description: 'Professional installation with premium materials and expert craftsmanship for lasting protection.',
          icon: Home,
          slug: 'roof-installation'
        },
        {
          title: 'Roof Replacement',
          description: 'Complete roof replacement services using top-quality shingles and materials.',
          icon: Building,
          slug: 'roof-replacement'
        },
        {
          title: 'Roof Repair',
          description: 'Quick and reliable repairs for leaks, storm damage, and wear and tear.',
          icon: Wrench,
          slug: 'roof-repair'
        },
        {
          title: 'Free Inspections',
          description: 'Comprehensive roof inspections to identify issues before they become problems.',
          icon: Shield,
          slug: 'free-inspections'
        }
      ],
      learnMore: 'Learn More'
    },
    testimonial: {
      title: 'Our Promise to You',
      subtitle: 'Committed to Excellence',
      quote: 'Every home tells a story, and every roof protects that story. At S NEW ROOF, we don\'t just provide roofing services - we deliver peace of mind. We understand that your home is your sanctuary, your family\'s safe haven. That\'s why we promise to treat your home with the same care and respect we would give our own. We don\'t just fix roofs; we protect families, preserve memories, and build trust that lasts a lifetime.',
      highlights: [
        'Honest assessments with no pressure',
        'Clear communication every step of the way',
        'Quality workmanship guaranteed',
        'Your satisfaction is our priority'
      ]
    },
    whyUs: {
      title: 'Why Choose S NEW ROOF?',
      subtitle: 'Excellence in Every Project',
      stats: [
        { number: '15+', label: 'Years Experience' },
        { number: '500+', label: 'Happy Customers' },
        { number: '100%', label: 'Satisfaction' },
        { number: '24/7', label: 'Support' }
      ],
      features: [
        { title: 'Licensed & Insured', description: 'C39 Lic. #1122623 - Fully licensed and insured for your protection', icon: Shield },
        { title: 'Family Owned', description: 'Serving Southern California families since 2008', icon: Heart },
        { title: 'Quality Materials', description: 'Only premium materials for lasting results', icon: Award },
        { title: 'Expert Team', description: 'Skilled professionals dedicated to excellence', icon: Users }
      ]
    },
    areas: {
      title: 'Areas We Serve',
      subtitle: 'Proudly Serving Southern California',
      locations: ['Orange County', 'Los Angeles County', 'Santa Ana', 'Anaheim', 'Irvine', 'Fullerton', 'Long Beach', 'Pasadena', 'Glendale', 'Torrance']
    },
    contact: {
      title: 'Get In Touch',
      subtitle: 'Ready to protect your home? Let\'s talk!',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      hours: 'Business Hours',
      hoursValue: 'Mon-Sat: 8AM - 6PM',
      whatsapp: 'WhatsApp Me',
      bookNow: 'Book Free Inspection',
      qrTitle: 'Scan to Upload Your Roof Damage Photo'
    },
    footer: {
      company: 'S NEW ROOF Inc.',
      tagline: 'Excellence is our standard.',
      rights: 'All Rights Reserved',
      poweredBy: 'Professional Roofing Services'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre Nosotros',
      services: 'Servicios',
      testimonial: 'Nuestra Promesa',
      contact: 'Contacto'
    },
    hero: {
      greeting: 'Bienvenido a',
      name: 'S NEW ROOF',
      tagline: 'Su Socio de Techos de Confianza',
      subtitle: 'Servicios Profesionales de Techos para Propietarios del Condado de Orange y LA',
      cta: 'Inspección Gratis',
      ctaSecondary: 'Contáctenos'
    },
    about: {
      title: 'Sobre S NEW ROOF',
      subtitle: 'Excelencia en Cada Proyecto',
      description: 'Con más de 15 años de experiencia en la industria de techos, S NEW ROOF está comprometido a ayudar a los propietarios a proteger su inversión más valiosa: su hogar. Ofrecemos servicios de techos de calidad con integridad, profesionalismo y artesanía que resiste la prueba del tiempo.',
      points: [
        'Dedicados a servir a los propietarios del Condado de Orange y LA',
        'Conocimiento experto de soluciones de techos para el clima del sur de California',
        'Comprometidos con la comunicación honesta y transparente',
        'Apasionados por ayudar a las familias a proteger sus hogares'
      ]
    },
    services: {
      title: 'Nuestros Servicios',
      subtitle: 'Soluciones Completas de Techos para Su Hogar',
      items: [
        {
          title: 'Instalación de Techos',
          description: 'Instalación profesional con materiales premium y artesanía experta para protección duradera.',
          icon: Home,
          slug: 'roof-installation'
        },
        {
          title: 'Reemplazo de Techos',
          description: 'Servicios completos de reemplazo usando tejas y materiales de alta calidad.',
          icon: Building,
          slug: 'roof-replacement'
        },
        {
          title: 'Reparación de Techos',
          description: 'Reparaciones rápidas y confiables para fugas, daños por tormentas y desgaste.',
          icon: Wrench,
          slug: 'roof-repair'
        },
        {
          title: 'Inspecciones Gratis',
          description: 'Inspecciones completas de techos para identificar problemas antes de que se agraven.',
          icon: Shield,
          slug: 'free-inspections'
        }
      ],
      learnMore: 'Más Información'
    },
    testimonial: {
      title: 'Nuestra Promesa para Usted',
      subtitle: 'Comprometidos con la Excelencia',
      quote: 'Cada hogar cuenta una historia, y cada techo protege esa historia. En S NEW ROOF, no solo proporcionamos servicios de techos: ofrecemos tranquilidad. Entendemos que su hogar es su santuario, el refugio seguro de su familia. Por eso prometemos tratar su hogar con el mismo cuidado y respeto que le daríamos al nuestro. No solo arreglamos techos; protegemos familias, preservamos recuerdos y construimos confianza que dura toda la vida.',
      highlights: [
        'Evaluaciones honestas sin presión',
        'Comunicación clara en cada paso',
        'Trabajo de calidad garantizado',
        'Su satisfacción es nuestra prioridad'
      ]
    },
    whyUs: {
      title: '¿Por Qué Elegir S NEW ROOF?',
      subtitle: 'Excelencia en Cada Proyecto',
      stats: [
        { number: '15+', label: 'Años de Experiencia' },
        { number: '500+', label: 'Clientes Felices' },
        { number: '100%', label: 'Satisfacción' },
        { number: '24/7', label: 'Soporte' }
      ],
      features: [
        { title: 'Licenciado y Asegurado', description: 'Lic. C39 #1122623 - Totalmente licenciado y asegurado para su protección', icon: Shield },
        { title: 'Empresa Familiar', description: 'Sirviendo a familias del sur de California desde 2008', icon: Heart },
        { title: 'Materiales de Calidad', description: 'Solo materiales premium para resultados duraderos', icon: Award },
        { title: 'Equipo Experto', description: 'Profesionales calificados dedicados a la excelencia', icon: Users }
      ]
    },
    areas: {
      title: 'Áreas que Servimos',
      subtitle: 'Orgullosamente Sirviendo al Sur de California',
      locations: ['Condado de Orange', 'Condado de Los Ángeles', 'Santa Ana', 'Anaheim', 'Irvine', 'Fullerton', 'Long Beach', 'Pasadena', 'Glendale', 'Torrance']
    },
    contact: {
      title: 'Póngase en Contacto',
      subtitle: '¿Listo para proteger su hogar? ¡Hablemos!',
      phone: 'Teléfono',
      email: 'Correo',
      address: 'Dirección',
      hours: 'Horario',
      hoursValue: 'Lun-Sáb: 8AM - 6PM',
      whatsapp: 'WhatsApp',
      bookNow: 'Reservar Inspección Gratis',
      qrTitle: 'Escanee para Subir Su Foto de Daño del Techo'
    },
    footer: {
      company: 'S NEW ROOF Inc.',
      tagline: 'La excelencia es nuestro estándar.',
      rights: 'Todos los Derechos Reservados',
      poweredBy: 'Servicios Profesionales de Techos'
    }
  }
}

type Language = 'en' | 'es'

// Company Information
const companyInfo = {
  phone: '(714) 770-4756',
  email: 'info@snewroof.com',
  address: '1415 E 17th St Suite 220A, Santa Ana, CA 92705',
  license: 'C39 Lic. #1122623',
  website: 'https://snewroof.com',
  bookingUrl: 'https://api.leadconnectorhq.com/widget/bookings/free-roof-inspection-snewroof',
  whatsappNumber: '17147704756' // Format: country code + number without symbols
}

export default function SNewRoofLandingPage() {
  const [language, setLanguage] = useState<Language>('en')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const t = translations[language]
  
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const whatsappLink = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(language === 'en' ? 'Hi! I\'m interested in learning more about your roofing services.' : '¡Hola! Estoy interesado en conocer más sobre sus servicios de techos.')}`

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <>
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <img 
                src="https://i.ibb.co.com/JjSZ3fF8/Untitled-design-2.png" 
                alt="S NEW ROOF Logo" 
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover shadow-md"
              />
              <div className="hidden sm:block">
                <span className={`font-bold text-lg ${scrolled ? 'text-slate-800' : 'text-white'}`}>S NEW ROOF</span>
                <p className={`text-xs ${scrolled ? 'text-slate-500' : 'text-white/80'}`}>Excellence is our standard</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {['home', 'about', 'services', 'testimonial', 'contact'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`font-medium capitalize transition-colors ${
                    scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {t.nav[item as keyof typeof t.nav]}
                </motion.button>
              ))}
              
              {/* Language Switcher */}
              <div className="flex items-center gap-2 ml-4">
                <Button
                  variant={language === 'en' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setLanguage('en')}
                  className={scrolled && language !== 'en' ? 'text-slate-600' : ''}
                >
                  EN
                </Button>
                <Button
                  variant={language === 'es' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setLanguage('es')}
                  className={scrolled && language !== 'es' ? 'text-slate-600' : ''}
                >
                  ES
                </Button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden items-center gap-2">
              <Button
                variant={language === 'en' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLanguage('en')}
                className={`${!scrolled ? 'text-white' : ''}`}
              >
                EN
              </Button>
              <Button
                variant={language === 'es' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setLanguage('es')}
                className={`${!scrolled ? 'text-white' : ''}`}
              >
                ES
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`${!scrolled ? 'text-white hover:text-white' : ''}`}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-lg shadow-xl border-t border-slate-100"
            >
              <div className="px-4 py-4 space-y-1">
                {['home', 'about', 'services', 'testimonial', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      scrollToSection(item)
                      setIsMenuOpen(false)
                    }}
                    className="block w-full text-left px-5 py-4 text-slate-700 hover:bg-amber-50 hover:text-amber-700 rounded-xl font-medium transition-all duration-200 capitalize text-lg active:scale-[0.98]"
                  >
                    {t.nav[item as keyof typeof t.nav]}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section 
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <motion.div 
          style={{ y }}
          className="absolute inset-0 z-0"
        >
          {/* Main Background Image */}
          <img 
            src="https://i.ibb.co.com/B24nx3qr/Whats-App-Image-2026-03-06-at-9-54-45-AM-1.jpg" 
            alt="Beautiful home with new roof"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Gradient Overlays for Impressive Look */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-amber-900/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
          {/* Animated Gradient Overlay */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-amber-500/10"
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </motion.div>

        {/* Animated Background Particles - using CSS animation instead of JS to avoid hydration issues */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-amber-400/30 rounded-full animate-pulse"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: `${3 + (i % 3)}s`,
              }}
            />
          ))}
        </div>

        <motion.div 
          style={{ opacity }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Badge variant="secondary" className="mb-6 bg-amber-500/20 text-amber-300 border-amber-500/30">
              {companyInfo.license}
            </Badge>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-amber-400 text-base sm:text-lg md:text-xl mb-2"
          >
            {t.hero.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-3 sm:mb-4 tracking-tight leading-tight"
          >
            {t.hero.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg sm:text-xl md:text-2xl text-amber-400 font-semibold mb-4 sm:mb-6"
          >
            {t.hero.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base sm:text-lg md:text-xl text-slate-300 mb-8 sm:mb-10 max-w-2xl mx-auto px-4"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4"
          >
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg shadow-2xl shadow-amber-500/30 transition-all hover:shadow-amber-500/50 hover:scale-105 w-full sm:w-auto"
              onClick={() => window.open(companyInfo.bookingUrl, '_blank')}
            >
              <Calendar className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
              {t.hero.cta}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-6 sm:px-8 py-5 sm:py-6 text-base sm:text-lg backdrop-blur-sm w-full sm:w-auto"
              onClick={() => scrollToSection('contact')}
            >
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="cursor-pointer"
              onClick={() => scrollToSection('about')}
            >
              <ChevronDown className="h-8 w-8 text-white/50" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-32 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Side */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <img
                    src="/images/hero-home.png"
                    alt="S NEW ROOF - Professional Roofing Services"
                    className="w-full max-w-md mx-auto"
                    loading="lazy"
                  />
                </motion.div>
                {/* Decorative Elements */}
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-400/20 rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-slate-400/20 rounded-full blur-2xl" />
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  className="absolute -z-10 -top-8 -right-8 w-32 h-32 border-4 border-amber-400/20 rounded-full"
                />
              </div>
            </motion.div>

            {/* Content Side */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="secondary" className="mb-4 bg-amber-100 text-amber-700">
                {t.about.title}
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-6">
                {t.about.subtitle}
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {t.about.description}
              </p>
              <ul className="space-y-4">
                {t.about.points.map((point, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="h-6 w-6 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-600">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 sm:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4 bg-slate-100 text-slate-700">
              {t.services.title}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              {t.services.subtitle}
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.services.items.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-slate-50 to-white hover:from-amber-50 hover:to-white overflow-hidden flex flex-col">
                  <CardContent className="p-6 relative flex flex-col flex-grow">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-amber-500/30"
                    >
                      <service.icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-amber-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 mb-4 flex-grow">
                      {service.description}
                    </p>
                    <Link 
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center text-amber-600 hover:text-amber-700 font-medium text-sm group/link"
                    >
                      {t.services.learnMore}
                      <ArrowRight className="ml-1 h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                    {/* Hover gradient effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Promise/Testimonial Section */}
      <section id="testimonial" className="py-20 sm:py-32 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 opacity-10">
          <img src="/images/pattern-bg.png" alt="" className="w-full h-full object-cover" loading="lazy" />
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-4 bg-amber-500/20 text-amber-300 border-amber-500/30">
              {t.testimonial.title}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {t.testimonial.subtitle}
            </h2>
          </motion.div>

          {/* Quote Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <Card className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl">
              <CardContent className="p-8 sm:p-12">
                <Quote className="h-12 w-12 text-amber-400 mb-6 opacity-50" />
                <p className="text-lg sm:text-xl text-white/90 leading-relaxed mb-8 italic">
                  &ldquo;{t.testimonial.quote}&rdquo;
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  {t.testimonial.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Badge variant="secondary" className="bg-amber-500/20 text-amber-300 border-amber-500/30 px-4 py-2">
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        {highlight}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Decorative Quote Marks */}
            <div className="absolute -top-6 -left-6 text-8xl text-amber-400/20 font-serif">"</div>
            <div className="absolute -bottom-6 -right-6 text-8xl text-amber-400/20 font-serif">"</div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 sm:py-32 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4 bg-amber-100 text-amber-700">
              {t.whyUs.title}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              {t.whyUs.subtitle}
            </h2>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {t.whyUs.stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center p-6 border-0 shadow-lg bg-gradient-to-br from-amber-50 to-white">
                  <CardContent className="p-0">
                    <motion.p
                      initial={{ scale: 0.5 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      className="text-4xl sm:text-5xl font-bold text-amber-600 mb-2"
                    >
                      {stat.number}
                    </motion.p>
                    <p className="text-slate-600 font-medium">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.whyUs.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full text-center p-6 border-0 shadow-lg hover:shadow-xl transition-shadow group">
                  <CardContent className="p-0">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-amber-100 group-hover:to-amber-200 transition-colors"
                    >
                      <feature.icon className="h-8 w-8 text-slate-600 group-hover:text-amber-600 transition-colors" />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 text-sm">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas We Serve */}
      <section className="py-20 sm:py-32 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge variant="secondary" className="mb-4 bg-amber-500/20 text-amber-300 border-amber-500/30">
              {t.areas.title}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              {t.areas.subtitle}
            </h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {t.areas.locations.map((location, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Badge
                  variant="outline"
                  className="px-4 py-2 text-white border-white/30 hover:bg-white/10 transition-colors cursor-default text-sm"
                >
                  <MapPin className="h-4 w-4 mr-2 text-amber-400" />
                  {location}
                </Badge>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-32 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge variant="secondary" className="mb-4 bg-amber-100 text-amber-700">
              {t.contact.title}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              {t.contact.subtitle}
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-1">{t.contact.phone}</h3>
                      <a href={`tel:${companyInfo.phone}`} className="text-lg text-amber-600 hover:text-amber-700 transition-colors">
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-1">{t.contact.email}</h3>
                      <a href={`mailto:${companyInfo.email}`} className="text-lg text-amber-600 hover:text-amber-700 transition-colors">
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-1">{t.contact.address}</h3>
                      <p className="text-slate-600">{companyInfo.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 mb-1">{t.contact.hours}</h3>
                      <p className="text-slate-600">{t.contact.hoursValue}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 shadow-lg"
                  onClick={() => window.open(whatsappLink, '_blank')}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  {t.contact.whatsapp}
                </Button>
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8 shadow-lg"
                  onClick={() => window.open(companyInfo.bookingUrl, '_blank')}
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  {t.contact.bookNow}
                </Button>
              </div>
            </motion.div>

            {/* QR Code Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex justify-center lg:justify-end"
            >
              <Card className="border-0 shadow-2xl max-w-sm w-full">
                <CardContent className="p-8 text-center">
                  <div className="mb-6">
                    <img
                      src="https://i.ibb.co.com/JjSZ3fF8/Untitled-design-2.png"
                      alt="S NEW ROOF Logo"
                      className="w-24 h-24 rounded-full mx-auto border-4 border-amber-200 shadow-lg object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">S NEW ROOF</h3>
                  <p className="text-amber-600 font-medium mb-6">Your Trusted Roofing Partner</p>
                  
                  <div className="bg-slate-50 rounded-xl p-4 mb-4">
                    <p className="text-sm text-slate-600 mb-3">{t.contact.qrTitle}</p>
                    <img
                      src="https://i.ibb.co.com/Gv8Sq4Xg/Maria-QR-Form.png"
                      alt="QR Code - Upload Roof Damage Photo"
                      className="w-48 h-48 mx-auto rounded-lg"
                      loading="lazy"
                    />
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                    <img 
                      src="https://i.ibb.co.com/0RZwPVxK/Untitled-design-5.png" 
                      alt="S NEW ROOF" 
                      className="w-6 h-6 rounded-full"
                      loading="lazy"
                    />
                    <span>S NEW ROOF Inc.</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl shadow-green-500/30"
      >
        <MessageCircle className="h-7 w-7" />
      </motion.a>

      {/* Footer */}
      <footer className="mt-auto bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.ibb.co.com/0RZwPVxK/Untitled-design-5.png" 
                alt="S NEW ROOF Logo" 
                className="h-12 w-12 rounded-full"
                loading="lazy"
              />
              <div>
                <h3 className="font-bold text-lg">{t.footer.company}</h3>
                <p className="text-slate-400 text-sm">{t.footer.tagline}</p>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-slate-400 text-sm mb-2">{t.footer.poweredBy}</p>
              <p className="text-slate-500 text-xs">
                © {new Date().getFullYear()} {t.footer.company}. {t.footer.rights}.
              </p>
            </div>
          </div>
          
          {/* License Info */}
          <div className="mt-8 pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm">{companyInfo.license}</p>
          </div>
        </div>
      </footer>
    </div>
    <Script
      src="https://link.msgsndr.com/js/external-tracking.js"
      strategy="afterInteractive"
      data-tracking-id="tk_f0a09374a6094ab9a4c1345ca43b3c48"
    />
  </>
  )
}
