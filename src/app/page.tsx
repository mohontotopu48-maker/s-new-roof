'use client'

import { useState, useEffect, useRef } from 'react'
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
      about: 'About Maria',
      services: 'Services',
      testimonial: 'My Promise',
      contact: 'Contact'
    },
    hero: {
      greeting: 'Hello, I\'m',
      name: 'Maria',
      role: 'Canvasser & Office Assistant',
      company: 'at S New Roof',
      subtitle: 'Your Trusted Roofing Expert in Orange County & LA County',
      cta: 'Get Free Inspection',
      ctaSecondary: 'Contact Me'
    },
    about: {
      title: 'About Maria',
      subtitle: 'Your Dedicated Roofing Professional',
      description: 'With years of experience in the roofing industry, I am committed to helping homeowners protect their most valuable investment - their home. As a canvasser and office assistant at S New Roof, I bridge the gap between quality roofing services and the families who need them.',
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
          icon: Home
        },
        {
          title: 'Roof Replacement',
          description: 'Complete roof replacement services using top-quality shingles and materials.',
          icon: Building
        },
        {
          title: 'Roof Repair',
          description: 'Quick and reliable repairs for leaks, storm damage, and wear and tear.',
          icon: Wrench
        },
        {
          title: 'Free Inspections',
          description: 'Comprehensive roof inspections to identify issues before they become problems.',
          icon: Shield
        }
      ]
    },
    testimonial: {
      title: 'Maria\'s Promise to You',
      subtitle: 'A Personal Message from Maria',
      quote: 'Every home tells a story, and every roof protects that story. When I knock on your door, I\'m not just offering a service - I\'m offering peace of mind. I understand that your home is your sanctuary, your family\'s safe haven. That\'s why I promise to treat your home with the same care and respect I would give my own. At S New Roof, we don\'t just fix roofs; we protect families, preserve memories, and build trust that lasts a lifetime. Let me show you why hundreds of homeowners across Orange County and LA County have chosen to work with us.',
      highlights: [
        'Honest assessments with no pressure',
        'Clear communication every step of the way',
        'Quality workmanship guaranteed',
        'Your satisfaction is my priority'
      ]
    },
    whyUs: {
      title: 'Why Choose S New Roof?',
      subtitle: 'Excellence in Every Project',
      stats: [
        { number: '20+', label: 'Years Experience' },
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
      qrTitle: 'Scan to Save My Contact'
    },
    footer: {
      company: 'S New Roof Inc.',
      tagline: 'Excellence is our standard.',
      rights: 'All Rights Reserved',
      poweredBy: 'Professional Landing Page for Maria'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre María',
      services: 'Servicios',
      testimonial: 'Mi Promesa',
      contact: 'Contacto'
    },
    hero: {
      greeting: 'Hola, soy',
      name: 'María',
      role: 'Promotora y Asistente de Oficina',
      company: 'en S New Roof',
      subtitle: 'Su Experta en Techos de Confianza en el Condado de Orange y LA',
      cta: 'Inspección Gratis',
      ctaSecondary: 'Contáctame'
    },
    about: {
      title: 'Sobre María',
      subtitle: 'Su Profesional de Techos Dedicada',
      description: 'Con años de experiencia en la industria de techos, estoy comprometida a ayudar a los propietarios a proteger su inversión más valiosa: su hogar. Como promotora y asistente de oficina en S New Roof, conecto los servicios de techos de calidad con las familias que los necesitan.',
      points: [
        'Dedicada a servir a los propietarios del Condado de Orange y LA',
        'Conocimiento experto de soluciones de techos para el clima del sur de California',
        'Comprometida con la comunicación honesta y transparente',
        'Apasionada por ayudar a las familias a proteger sus hogares'
      ]
    },
    services: {
      title: 'Nuestros Servicios',
      subtitle: 'Soluciones Completas de Techos para Su Hogar',
      items: [
        {
          title: 'Instalación de Techos',
          description: 'Instalación profesional con materiales premium y artesanía experta para protección duradera.',
          icon: Home
        },
        {
          title: 'Reemplazo de Techos',
          description: 'Servicios completos de reemplazo usando tejas y materiales de alta calidad.',
          icon: Building
        },
        {
          title: 'Reparación de Techos',
          description: 'Reparaciones rápidas y confiables para fugas, daños por tormentas y desgaste.',
          icon: Wrench
        },
        {
          title: 'Inspecciones Gratis',
          description: 'Inspecciones completas de techos para identificar problemas antes de que se agraven.',
          icon: Shield
        }
      ]
    },
    testimonial: {
      title: 'La Promesa de María para Usted',
      subtitle: 'Un Mensaje Personal de María',
      quote: 'Cada hogar cuenta una historia, y cada techo protege esa historia. Cuando toco su puerta, no solo ofrezco un servicio: ofrezco tranquilidad. Entiendo que su hogar es su santuario, el refugio seguro de su familia. Por eso prometo tratar su hogar con el mismo cuidado y respeto que le daría al mío. En S New Roof, no solo arreglamos techos; protegemos familias, preservamos recuerdos y construimos confianza que dura toda la vida. Permítame mostrarle por qué cientos de propietarios en el Condado de Orange y el Condado de LA han elegido trabajar con nosotros.',
      highlights: [
        'Evaluaciones honestas sin presión',
        'Comunicación clara en cada paso',
        'Trabajo de calidad garantizado',
        'Su satisfacción es mi prioridad'
      ]
    },
    whyUs: {
      title: '¿Por Qué Elegir S New Roof?',
      subtitle: 'Excelencia en Cada Proyecto',
      stats: [
        { number: '20+', label: 'Años de Experiencia' },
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
      qrTitle: 'Escanee para Guardar Mi Contacto'
    },
    footer: {
      company: 'S New Roof Inc.',
      tagline: 'La excelencia es nuestro estándar.',
      rights: 'Todos los Derechos Reservados',
      poweredBy: 'Página de Aterrizaje Profesional para María'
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

export default function MariaLandingPage() {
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

  const whatsappLink = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(language === 'en' ? 'Hi Maria! I\'m interested in learning more about your roofing services.' : '¡Hola María! Estoy interesado en conocer más sobre sus servicios de techos.')}`

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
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
                src="https://i.ibb.co/JjCXRQw9/snr-linkedin-icon-26-sc-original-blue-1.jpg" 
                alt="S New Roof Logo" 
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover shadow-md"
              />
              <div className="hidden sm:block">
                <span className={`font-bold text-lg ${scrolled ? 'text-slate-800' : 'text-white'}`}>S New Roof</span>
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
              className="md:hidden bg-white shadow-lg"
            >
              <div className="px-4 py-4 space-y-2">
                {['home', 'about', 'services', 'testimonial', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg capitalize"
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
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
          <img 
            src="/images/hero-home.png" 
            alt="Beautiful home with new roof"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
        </motion.div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-amber-400/20 rounded-full"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              }}
              animate={{
                y: [null, -20, 20, -20],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 2,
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
            className="text-amber-400 text-lg sm:text-xl mb-2"
          >
            {t.hero.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-4"
          >
            {t.hero.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl sm:text-2xl text-slate-300 mb-2"
          >
            {t.hero.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg sm:text-xl text-amber-400 font-semibold mb-6"
          >
            {t.hero.company}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8 py-6 text-lg shadow-2xl shadow-amber-500/30 transition-all hover:shadow-amber-500/50 hover:scale-105"
              onClick={() => window.open(companyInfo.bookingUrl, '_blank')}
            >
              <Calendar className="mr-2 h-5 w-5" />
              {t.hero.cta}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg backdrop-blur-sm"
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

      {/* About Maria Section */}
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
                    src="/images/maria-profile.png"
                    alt="Maria - S New Roof"
                    className="w-full max-w-md mx-auto"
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
                <Card className="h-full group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-slate-50 to-white hover:from-amber-50 hover:to-white overflow-hidden">
                  <CardContent className="p-6 relative">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-amber-500/30"
                    >
                      <service.icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-amber-700 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600">
                      {service.description}
                    </p>
                    {/* Hover gradient effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Maria's Promise/Testimonial Section */}
      <section id="testimonial" className="py-20 sm:py-32 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute inset-0 opacity-10">
          <img src="/images/pattern-bg.png" alt="" className="w-full h-full object-cover" />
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
                      src="/images/maria-profile.png"
                      alt="Maria"
                      className="w-24 h-24 rounded-full mx-auto border-4 border-amber-200 shadow-lg object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{t.hero.name}</h3>
                  <p className="text-amber-600 font-medium mb-6">{t.hero.role}</p>
                  
                  <div className="bg-slate-50 rounded-xl p-4 mb-4">
                    <p className="text-sm text-slate-600 mb-3">{t.contact.qrTitle}</p>
                    <img
                      src={`/api/qrcode?url=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : companyInfo.website)}`}
                      alt="QR Code"
                      className="w-48 h-48 mx-auto rounded-lg"
                    />
                  </div>
                  
                  <div className="flex items-center justify-center gap-2 text-sm text-slate-500">
                    <img 
                      src="https://i.ibb.co/JjCXRQw9/snr-linkedin-icon-26-sc-original-blue-1.jpg" 
                      alt="S New Roof" 
                      className="w-6 h-6 rounded-full"
                    />
                    <span>S New Roof Inc.</span>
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
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.ibb.co/JjCXRQw9/snr-linkedin-icon-26-sc-original-blue-1.jpg" 
                alt="S New Roof Logo" 
                className="h-12 w-12 rounded-full"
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
  )
}
