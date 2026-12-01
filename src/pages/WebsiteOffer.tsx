import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import useSEO from '../lib/useSEO'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    title: 'Professional website design',
    items: [
      'Modern, professional design tailored to your business',
      'Customised colours, branding and styling',
      'Clean, easy-to-navigate layout',
      'Up to 3 standard pages (Home, About, Contact)',
      'Integration of existing logos and imagery',
    ],
  },
  {
    title: 'Mobile-friendly experience',
    items: [
      'Responsive design for mobile, tablet and desktop',
      'Optimised layouts for different screen sizes',
      'Easy-to-use navigation and contact options',
    ],
  },
  {
    title: 'Essential business features',
    items: [
      'Contact and enquiry form',
      'Click-to-call phone and email links',
      'Social media links',
      'Clear calls to action',
      'Google Maps integration where applicable',
    ],
  },
  {
    title: 'Search engine optimisation',
    items: [
      'Basic on-page SEO configuration',
      'Page titles and meta descriptions',
      'Search-friendly structure and headings',
      'Image optimisation and descriptive alt text',
      'Google indexing and Search Console guidance',
    ],
  },
  {
    title: 'Website launch & handover',
    items: [
      'Pre-launch testing and quality checks',
      'Broken link and functionality checks',
      'Website deployment and launch',
      'Basic handover and management guidance',
    ],
  },
]

export default function WebsiteOffer() {
  useSEO(
    'Small Business Website Launch Package | Steed Systems',
    'Professional website development for small businesses starting at $500. Flexible management options from Steed Systems, Melville, Perth WA.',
  )
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.batch('.offer-card', {
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            scale: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.6,
            ease: 'power3.out',
            overwrite: true,
          }),
        start: 'top 88%',
      })
      gsap.set('.offer-card', { opacity: 0, scale: 0.96, y: 20 })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      {/* Introductory offer section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-8 text-center reveal">
        <span className="text-[var(--accent)] font-bold tracking-wide text-sm inline-block mb-4">
          Introductory offer
        </span>
        <h1 className="text-5xl sm:text-6xl font-bold mb-6 mt-10">Small business website launch package</h1>
        <p className="text-[var(--muted)] text-xl mb-8 max-w-2xl mx-auto">
          A professional online presence without the big-agency price tag.
        </p>
        <div className="inline-flex items-baseline gap-2">
          <span className="text-6xl sm:text-7xl font-bold">$500</span>
          <span className="text-[var(--muted)]">one-off</span>
        </div>
        <p className="text-[var(--muted)] mt-6 max-w-2xl mx-auto">
          Your business deserves a professional online presence. Steed Systems helps small businesses
          establish a modern, functional website that builds credibility, showcases their services and
          makes it easier for potential customers to get in touch.
        </p>
        <Link
          to="/contact?package=website-launch&option=fully-managed"
          className="btn-primary inline-flex items-center gap-2 mt-8"
        >
          Get Started &ndash; $500 Website <ArrowRight size={18} />
        </Link>
      </section>

      {/* What's included */}
      <section className="bg-[#141416] bg-grid py-16 reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold mb-4 text-center">What's included</h2>
          <p className="text-[var(--muted)] text-center mb-12 max-w-2xl mx-auto">
            Everything you need to launch and grow online.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
            {features.slice(0, 3).map((f) => (
              <div key={f.title} className="card p-6 text-center offer-card h-full">
                <h3 className="text-xl font-semibold mb-4">{f.title}</h3>
                <ul className="text-[var(--muted)] text-sm space-y-2">
                  {f.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-left">
                      <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="lg:col-span-3 flex flex-col lg:flex-row items-start lg:items-center justify-center gap-6">
              {features.slice(3).map((f) => (
                <div key={f.title} className="card p-6 text-center offer-card h-full flex-1 max-w-md">
                  <h3 className="text-xl font-semibold mb-4">{f.title}</h3>
                  <ul className="text-[var(--muted)] text-sm space-y-2">
                    {f.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-left">
                        <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Management options */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Choose how your website is managed</h2>
          <p className="text-[var(--muted)] max-w-2xl mx-auto">
            Whether you prefer to manage your own hosting or leave everything in our hands, Steed
            Systems offers flexible options to suit your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 stagger">
          {/* Option 1: Customer-Owned */}
          <div className="card p-8 offer-card">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[var(--muted)] text-xs uppercase tracking-wider font-bold">
                Option 1
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-2">Customer-owned setup</h3>
            <div className="text-4xl sm:text-5xl font-bold mb-6">$100<span className="text-lg text-[var(--muted)] font-normal"> one-off</span></div>
            <h4 className="text-xl font-semibold mb-3">Your accounts. Your ownership. Your control.</h4>
            <p className="text-[var(--muted)] mb-6">
              Prefer to own and manage your own domain and hosting subscriptions? No problem. You
              purchase your domain name and hosting directly from your preferred providers, retaining
              ownership and control of your accounts. Steed Systems takes care of the technical
              configuration and website deployment.
            </p>
            <h5 className="text-base font-semibold mb-3">What's included:</h5>
            <ul className="text-[var(--muted)] text-sm space-y-2 mb-8">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Recommendations for suitable domain and hosting providers
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Guidance through account registration and purchase
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Assistance with securely sharing account access
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Website deployment and configuration
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Domain connection and DNS configuration
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                SSL certificate and HTTPS setup
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Website testing and launch assistance
              </li>
            </ul>
            <p className="text-[var(--muted)] text-sm italic">
              Domain registration and hosting subscriptions are purchased and paid for directly by
              the customer.
            </p>
          </div>

          {/* Option 2: Fully Managed */}
          <div className="card p-8 offer-card border-[var(--accent)] relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0a0a0b] px-2">
              <span className="text-[var(--accent)] text-xs uppercase tracking-wider font-bold">
                Recommended
              </span>
            </div>
            <h3 className="text-2xl font-bold mb-2">Fully managed website hosting</h3>
            <div className="text-4xl sm:text-5xl font-bold mb-6">$60<span className="text-lg text-[var(--muted)] font-normal"> /month</span></div>
            <h4 className="text-xl font-semibold mb-3">We take care of everything.</h4>
            <p className="text-[var(--muted)] mb-6">
              Don't want to worry about domain registrations, hosting accounts, renewals or technical
              configurations? Let Steed Systems take care of it. We'll organise, configure and manage
              the infrastructure required to keep your website online.
            </p>
            <h5 className="text-base font-semibold mb-3">What's included:</h5>
            <ul className="text-[var(--muted)] text-sm space-y-2 mb-8">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Domain registration and administration
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Website hosting and deployment
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                DNS and domain configuration
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                SSL certificate and secure HTTPS
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Hosting infrastructure management
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Domain and hosting renewal management
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Basic hosting-related technical support
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--accent)]" size={16} />
                Assistance with future website transfers
              </li>
            </ul>
            <p className="text-[var(--muted)] text-sm mb-6">
              No need to manage multiple hosting accounts or worry about the technical side. Steed
              Systems handles the administration and infrastructure to keep your website online.
            </p>
            <p className="text-[var(--muted)] text-sm italic">
              The monthly fee covers hosting administration, technical expertise and ongoing
              management. Additional website development, substantial content changes and new
              functionality are quoted separately.
            </p>
            <p className="text-[var(--muted)] text-sm italic mt-4">
              Hosting allowances: standard small-business hosting with shared server resources,
              SSL certificate, regular backups and security updates. Support boundaries: support is
              limited to hosting administration and infrastructure — content edits, design changes
              and new feature development are quoted separately. Response within 2 business days
              during standard Perth business hours (Mon–Fri, 9am–5pm AWST). No 24/7 emergency
              support or unlimited change requests.
            </p>
            <p className="text-[var(--muted)] text-sm italic mt-4">
              The $60/month fee is based on low-traffic small-business hosting. If your website
              requires more extensive hosting resources, higher traffic or specialised infrastructure,
              a different cost will apply to the customer.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing summary */}
      <section className="bg-[#141416] bg-grid py-16 reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold mb-8 text-center">Pricing summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#2a2a2e]">
                  <th className="pb-4 text-[var(--text)] font-bold text-sm uppercase tracking-wider"></th>
                  <th className="pb-4 text-[var(--text)] font-bold text-sm uppercase tracking-wider">Customer-owned</th>
                  <th className="pb-4 text-[var(--text)] font-bold text-sm uppercase tracking-wider">Fully managed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2a2a2e]">
                <tr>
                  <td className="py-4 text-[var(--text)] font-semibold">Website development</td>
                  <td className="py-4 text-[var(--muted)]">$500</td>
                  <td className="py-4 text-[var(--muted)]">$500</td>
                </tr>
                <tr>
                  <td className="py-4 text-[var(--text)] font-semibold">Setup fee</td>
                  <td className="py-4 text-[var(--muted)]">$100 one-off</td>
                  <td className="py-4 text-[var(--muted)]">Included</td>
                </tr>
                <tr>
                  <td className="py-4 text-[var(--text)] font-semibold">Monthly fee</td>
                  <td className="py-4 text-[var(--muted)]">$0</td>
                  <td className="py-4 text-[var(--muted)]">$60/month</td>
                </tr>
                <tr>
                  <td className="py-4 text-[var(--text)] font-semibold">Domain and hosting</td>
                  <td className="py-4 text-[var(--muted)]">Customer purchases directly</td>
                  <td className="py-4 text-[var(--muted)]">Managed by Steed Systems</td>
                </tr>
                <tr>
                  <td className="py-4 text-[var(--text)] font-semibold">Technical administration</td>
                  <td className="py-4 text-[var(--muted)]">Initial setup only</td>
                  <td className="py-4 text-[var(--muted)]">Ongoing management</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[var(--muted)] text-sm mt-6 max-w-2xl mx-auto">
            Both options include the same $500 website development package. The only difference is
            how your domain, hosting and ongoing technical administration are managed.
          </p>
        </div>
      </section>

      {/* Final CTAs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center reveal">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact?package=website-launch&option=fully-managed"
            className="btn-primary inline-flex items-center gap-2"
          >
            Get Started &ndash; $500 website <ArrowRight size={18} />
          </Link>
          <Link to="/contact" className="btn-secondary inline-flex items-center gap-2">
            Discuss your website <ArrowRight size={18} />
          </Link>
        </div>
        <p className="text-[var(--muted)] text-sm mt-6 max-w-xl mx-auto">
          Not sure which option is right for you? Get in touch and we'll help you decide.
        </p>
      </section>
    </div>
  )
}
