'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Shield, CheckCircle2, ArrowLeft, Phone, MessageCircle, 
  Award, Clock, Users, Star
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
  'Complete Roof Assessment',
  'Detailed Inspection Report',
  'Photo Documentation',
  'Problem Identification',
  'Repair Recommendations',
  'No Obligation - 100% Free'
]

const benefits = [
  {
    icon: Shield,
    title: 'Prevent Problems',
    description: 'Catch issues early before they become expensive repairs.'
  },
  {
    icon: Award,
    title: 'Expert Evaluation',
    description: 'Professional assessment by experienced roofers.'
  },
  {
    icon: Clock,
    title: 'Quick & Easy',
    description: 'Most inspections completed in under an hour.'
  },
  {
    icon: Users,
    title: 'No Pressure',
    description: 'Honest assessment with no sales pressure.'
  }
]

export default function FreeInspectionsPage() {
  const whatsappLink = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent('Hi! I\'d like to schedule a free roof inspection.')}`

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
              <Shield className="h-8 w-8 text-white" />
            </div>
            <Badge variant="secondary" className="bg-green-500/20 text-green-300 border-green-500/30">
              100% Free
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6"
          >
            Free Roof Inspections
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-slate-300 max-w-3xl mb-8"
          >
            Comprehensive roof inspections to identify issues before they become problems. No cost, no obligation - just peace of mind.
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
              Schedule Free Inspection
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
              <Badge variant="secondary" className="mb-4 bg-green-100 text-green-700">
                What\'s Included
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-6">
                Free Comprehensive Roof Inspection
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Our thorough inspection covers every aspect of your roof\'s condition. We document our findings and provide honest recommendations with no obligation.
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
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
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
              Schedule Your Free Inspection Today
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              Protect your home with a professional roof inspection - completely free!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8"
                onClick={() => window.open(companyInfo.bookingUrl, '_blank')}
              >
                Book Now - It\'s Free!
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
