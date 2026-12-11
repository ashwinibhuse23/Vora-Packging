import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTag from './SectionTag'

gsap.registerPlugin(ScrollTrigger)

const articles = [
  {
    category: 'Pharma Compliance',
    readTime: '4 min read',
    title: 'Why DMF Registration Matters for Pharmaceutical Bottle Seals',
    excerpt:
      'Understanding Drug Manufacturing File requirements for packaging materials that come in direct contact with pharmaceutical products.',
    image: '/public/insights/blog1.png',
  },
  {
    category: 'Sealing Technology',
    readTime: '5 min read',
    title: 'Induction Heat Seal vs. Non-Induction Liners: Choosing the Right Fit',
    excerpt:
      'A practical guide to selecting tamper-evident induction liners, EPE wads, and pressure-sensitive seals by container material.',
    image: '/public/insights/blog2.png',
  },
  {
    category: 'Sustainability',
    readTime: '3 min read',
    title: 'Transitioning to CO2 Gas Foaming in EPE Cap Liner Production',
    excerpt:
      'How replacing Freon with CO2 gas foaming improves environmental responsibility while maintaining consistent liner compressibility.',
    image: '/public/insights/blog3.png',
  },
]

export default function BlogsSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-blog-card]',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="blogs"
      className="border-t border-brand-grey-border/70 bg-brand-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-blog-card className="mx-auto max-w-2xl text-center">
          <div className="inline-block">
            <SectionTag>Industry Knowledge</SectionTag>
          </div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand-grey-dark uppercase sm:text-4xl">
            Packaging <span className="text-brand-red">Insights &amp; Guides</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {articles.map((post) => (
            <article
              key={post.title}
              data-blog-card
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand-grey-border bg-brand-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-red/35 hover:shadow-lg"
            >
              <div className="h-48 overflow-hidden bg-brand-grey-light">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="rounded-full bg-brand-red-light px-3 py-1 text-brand-red">
                      {post.category}
                    </span>
                    <span className="text-brand-grey">{post.readTime}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold leading-snug text-brand-grey-dark transition-colors group-hover:text-brand-red">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-grey">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
