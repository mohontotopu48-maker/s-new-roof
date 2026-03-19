'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Home, CheckCircle2, ArrowLeft, Phone, MessageCircle, 
  Shield, Award, Clock, Users, Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const companyInfo = {
  phone: '(714) 770-4756',
  bookingUrl: 'https://api.leadconnectorhq.com/widget/bookings/free-roof-inspection-snewroof',
  whatsappNumber: '17147704756'
}

const features = [
  'Premium Quality Materials',
  'Expert Craftsmanship',
  'Manufacturer Warranties',
  'Professional Installation Team',
  'Complete Clean-Up Guaranteed',
  'Detailed Project Timeline'
]

const benefits = [
  {
    icon: Shield,
    title: 'Long-Lasting Protection',
    description: 'Our installations are built to withstand Southern California\'s unique climate conditions for decades.'
  },
  {
    icon: Award,
    title: 'Premium Materials',
    description: 'We use only top-quality shingles and materials from trusted manufacturers.'
  },
  {
    icon: Clock,
    title: 'Efficient Installation',
    description: 'Our experienced team completes most installations quickly with minimal disruption.'
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Licensed professionals with years of experience in roof installations.'
  }
]

export default function RoofInstallationPage() {
  const whatsappLink = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent('Hi! I\'m interested in roof installation services.')}`

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 sm:py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Link 
              href="/"
              className="inline-flex items-center text-amber-400 hover:text-amber-300 transition-colors"
            >
              <ArrowLeft className="mr-2 h-5 w-5" />
              Back to Home
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Home className="h-8 w-8 text-white" />
            </div>
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-300 border-amber-500/30">
              Professional Service
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Roof Installation
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-slate-300 max-w-3xl mb-8"
          >
            Professional roof installation services with premium materials and expert craftsmanship for lasting protection of your home.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8"
              onClick={() => window.open(companyInfo.bookingUrl, '_blank')}
            >
              Get Free Estimate
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
              onClick={() => window.open(whatsappLink, '_blank')}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Us
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge variant="secondary" className="mb-4 bg-amber-100 text-amber-700">
                What We Offer
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-6">
                Complete Roof Installation Services
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Our professional roof installation service includes everything from initial consultation to final cleanup. We handle all aspects of your new roof installation with precision and care.
              </p>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="h-5 w-5 text-amber-500" />
                    <span className="text-slate-700">{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {benefits.map((benefit, index) => (
                <Card key={index} className="p-4 border-0 shadow-lg">
                  <CardContent className="p-0">
                    <benefit.icon className="h-8 w-8 text-amber-500 mb-3" />
                    <h3 className="font-semibold text-slate-800 mb-2">{benefit.title}</h3>
                    <p className="text-sm text-slate-600">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready for a New Roof?
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Contact us today for a free estimate on your roof installation project.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8"
                onClick={() => window.open(companyInfo.bookingUrl, '_blank')}
              >
                Schedule Free Inspection
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Phone className="mr-2 h-5 w-5" />
                {companyInfo.phone}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
