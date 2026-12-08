import PageHeader from '../components/PageHeader'
import StatisticsSection from '../components/StatisticsSection'
import AboutSection from '../components/AboutSection'
import IndustriesSection from '../components/IndustriesSection'
import ProductsSection from '../components/ProductsSection'
import BottleScrollSection from '../components/BottleScrollSection'
import CertificationSection from '../components/CertificationSection'
import AttainmentsSection from '../components/AttainmentsSection'
import ClientLogosSection from '../components/ClientLogosSection'
import TestimonialsSection from '../components/TestimonialsSection'
import BlogsSection from '../components/BlogsSection'

export default function HomePage() {
  return (
    <main>
      <PageHeader />
      <StatisticsSection />
      <AboutSection />
      <IndustriesSection />
      <ProductsSection />
      <BottleScrollSection />
      <CertificationSection />
      <AttainmentsSection />
      <ClientLogosSection />
      <TestimonialsSection />
      <BlogsSection />
    </main>
  )
}
