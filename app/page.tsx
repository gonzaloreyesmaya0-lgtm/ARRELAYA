import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { ServicesSection } from '@/components/services-section'
import { HowItWorks } from '@/components/how-it-works'
import { ProfessionalsSection } from '@/components/professionals-section'
import { Testimonials } from '@/components/testimonials'
import { FaqSection } from '@/components/faq-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <ServicesSection />
      <HowItWorks />
      <ProfessionalsSection />
      <Testimonials />
      <FaqSection />
      <SiteFooter />
    </main>
  )
}
