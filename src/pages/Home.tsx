import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import OnlinePresenceDiagram from '../components/OnlinePresenceDiagram'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import useSEO from '../lib/useSEO'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  { title: 'Website Development', desc: 'Custom business websites, landing pages and redesigns built for speed, clarity and conversion.' },
  { title: 'Digital Consulting', desc: 'Practical digital presence assessments, strategy and workflow improvements.' },
  { title: 'Digital Marketing', desc: 'SEO, Google Business Profile optimisation and social media strategy.' },
  { title: 'Business Analysis', desc: 'Operational efficiency, growth and revenue, customer experience and process improvement.' },
  { title: 'Photography & Content', desc: 'Photography and creative production.' },
  { title: 'AI & Automation', desc: 'Practical AI workflows, automation and enquiry handling for small business.' },
]

export default function Home() {
  useSEO('Steed Systems | Website Development & Digital Consulting Perth', 'Website development, digital consulting and AI automation for small businesses in Melville, Palmyra, Bicton, Attadale, Applecross, Fremantle and Perth.')
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const heading = document.querySelector<HTMLElement>('.hero-heading')
      if (heading && !heading.querySelector('.hero-word')) {
        const words = heading.textContent!.trim().split(/\s+/)
        heading.innerHTML = words.map(w => `<span class="hero-word inline-block">${w}</span>`).join(' ')
      }

      gsap.set('.hero-word', { opacity: 0, y: 20 })
      gsap.set('.hero-subtext', { opacity: 0, y: 20 })
      gsap.set('.logo-b', { filter: 'blur(8px)', scale: 1.15, opacity: 0 })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.to('.logo-a', {
        keyframes: [
          { filter: 'blur(8px)', duration: 0.5, ease: 'power2.in' },
          { opacity: 0, scale: 1.15, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' }
        ]
      }, 0.2)
      tl.to('.logo-b', {
        keyframes: [
          { filter: 'blur(0px)', duration: 0.5, ease: 'power2.out' },
          { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.inOut' }
        ]
      }, 0.2)
      tl.from('.hero-word', { opacity: 0, y: 20, stagger: 0.04, duration: 0.45 }, 0.5)
      tl.to('.hero-subtext', { opacity: 1, y: 0, duration: 0.5 }, 2)

      gsap.to('.logo-a', {
        keyframes: [
          { filter: 'blur(8px)', duration: 0.5, ease: 'power2.in' },
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' }
        ],
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
        delay: 1.5
      })
      gsap.to('.logo-b', {
        keyframes: [
          { filter: 'blur(0px)', duration: 0.5, ease: 'power2.out' },
          { opacity: 0, scale: 1.15, filter: 'blur(8px)', duration: 1.5, ease: 'power2.inOut' }
        ],
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
        delay: 1.5
      })

      ScrollTrigger.batch('.card', {
        onEnter: (batch) => gsap.to(batch, { opacity: 1, scale: 1, y: 0, stagger: 0.12, duration: 0.6, ease: 'power3.out', overwrite: true }),
        start: 'top 88%',
      })
      gsap.set('.card', { opacity: 0, scale: 0.96, y: 20 })
    }, ref)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={ref}>
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 sm:py-8 text-center">
          <h1 className="text-6xl sm:text-7xl leading-tight mb-6 font-bold hero-heading">It's time to update your business.</h1>
          <h2 className="text-5xl sm:text-6xl font-bold mb-4">Your business deserves a better digital presence</h2>
          <div className="relative mx-auto mb-6 w-40 h-40">
            <img src="/logo.png" className="logo-a absolute inset-0 w-full h-full object-contain" alt="" />
            <img src="/logo2.png" className="logo-b absolute inset-0 w-full h-full object-contain opacity-0" alt="" />
          </div>
          <p className="text-[var(--muted)] text-xl mb-4 max-w-2xl mx-auto hero-subtext">We take care of the digital side of your business, helping you improve visibility, streamline operations and create better customer experiences.</p>
        </div>
      </section>

      <OnlinePresenceDiagram />

      <section className="bg-[#141416] bg-grid py-16 text-center reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-4">Ready to grow your business?</h2>
        <p className="text-[var(--muted)] max-w-2xl mx-auto mb-8">Your website and digital presence are often the first impression potential customers have. Find out what's working, what's holding you back and where you could improve.</p>
        <Link to="/assessment" className="btn-primary inline-flex items-center gap-2">Get Your Free Digital Assessment <ArrowRight size={18}/></Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <h2 className="text-3xl font-bold mb-4 text-center">Core services</h2>
        <p className="text-[var(--muted)] max-w-3xl mb-12 mx-auto text-center">Steed Systems provides practical, personalised digital solutions that help small businesses establish, improve and manage their online presence.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger">
          {services.slice(0,3).map(s=>(
            <div key={s.title} className="card p-6 text-center">
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-[var(--muted)] text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-6 stagger mt-6">
          {services.slice(3).map(s=>(
            <div key={s.title} className="card p-6 text-center w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
              <p className="text-[var(--muted)] text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <h2 className="text-3xl font-bold mb-8 text-center">Why choose Steed Systems</h2>
        <ul className="flex flex-col gap-4 mx-auto w-fit">
          {['Direct communication with a Perth based consultant', 'Personalised solutions', 'Transparent and accessible pricing', 'Practical recommendations based on your business', 'Ongoing support and long-term relationships', 'Combines web, marketing, photography and AI'].map(i => (
            <li key={i} className="flex items-center gap-3 text-[var(--muted)] whitespace-nowrap"><CheckCircle2 className="mt-0.5 shrink-0" size={20}/>{i}</li>
          ))}
        </ul>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <h2 className="text-3xl font-bold mb-8 text-center">How it works</h2>
        <div className="grid md:grid-cols-4 gap-6 stagger">
          {['DISCOVER','DEVELOP','OPTIMISE','SUPPORT'].map((s,i)=>(
            <div key={s} className="card p-6 text-center">
              <div className="font-bold text-3xl mb-2"><span className="text-[var(--accent)]">0{i+1} - </span><span className="text-white">{s}</span></div>
              <p className="text-[var(--muted)] text-sm mt-2">{['Understand the business, its customers and its current digital presence. Free digital assessment','Design and build a professional website and digital infrastructure.','Improve visibility, usability, functionality and customer conversion.','Provide ongoing consulting, maintenance and digital improvements.'][i]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#141416] bg-grid py-16 text-center reveal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-4">Is your online presence working for your business?</h2>
        <p className="text-[var(--muted)] max-w-2xl mx-auto mb-8">Get a complimentary digital presence assessment. No obligation.</p>
        <Link to="/assessment" className="btn-primary inline-flex items-center gap-2">Get Your Free Digital Assessment <ArrowRight size={18}/></Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 reveal">
        <h2 className="text-3xl font-bold mb-4 text-center">Frequently asked questions</h2>
        <div className="grid sm:grid-cols-2 gap-4 stagger">
          {[
            ['How long does a website take?','Typically 2-4 weeks depending on scope and content.'],
            ['Do I need to provide content?','We can work with your content or help create it.'],
            ['Is the assessment really free?','Yes, complimentary with no obligation.'],
            ['What does the assessment include?','A review of design, mobile, SEO, Google Business Profile and enquiry paths.'],
            ['Do you offer ongoing support?','Yes, through tailored monthly arrangements.'],
            ['Can you redesign an existing site?','Yes, redesigns are a core service.'],
          ].map(([q,a])=>(
            <div key={q} className="card p-5 text-center">
              <div className="font-semibold text-[var(--text)] mb-1">{q}</div>
              <div className="text-[var(--muted)] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to improve your digital presence?</h2>
        <Link to="/contact" className="btn-primary inline-flex items-center gap-2">Discuss a digital project <ArrowRight size={18}/></Link>
      </section>
    </div>
  )
}

