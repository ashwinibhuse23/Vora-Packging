import { Helmet } from '@dr.pogodin/react-helmet'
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
      <Helmet>
        <title>
          Vora Seal Packaging | Precision Closure &amp; Induction Sealing Liners
        </title>
        <meta
          name="description"
          content="Vora Seal Packaging — ISO 22000:2018 certified and US FDA DMF registered manufacturer of induction heat seal liners, non-induction seal liners, and laminated liners for pharma, food, beverage, cosmetics, agrochemical, and lubricant industries."
        />
        <meta
          name="keywords"
          content="Vora Seal Packaging, induction heat seal liners, non-induction seal liners, laminated liners, closure sealing solutions, ISO 22000, US FDA DMF"
        />
        <meta property="og:site_name" content="Vora Seal Packaging" />
        <meta
          property="og:title"
          content="Vora Seal Packaging | Precision Closure & Induction Sealing Liners"
        />
        <meta
          property="og:description"
          content="ISO 22000:2018 certified and US FDA DMF registered closure sealing liner solutions trusted by leading global brands."
        />
        <meta property="og:type" content="website" />
      </Helmet>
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
