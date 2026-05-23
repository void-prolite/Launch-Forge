import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { Rocket, BarChart3, Users, Check, Twitter, Github, Linkedin, X, Send, Calendar, ChevronRight, Briefcase, BookOpen } from 'lucide-react'

// Custom hook for count-up animation
function useCountUp(target, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!trigger) return
    let startTime
    const start = 0

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(start + (target - start) * easeOut)
      setCount(current)
      if (progress < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [target, duration, trigger])

  return count
}

// Fade in section component
const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

const FadeInSection = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: isMobile ? 12 : 32, filter: isMobile ? 'none' : 'blur(8px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'none' }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: isMobile ? 0.4 : 0.7, delay: isMobile ? delay * 0.5 : delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
)

// Glow divider component
const GlowDivider = () => (
  <div className="relative flex items-center justify-center my-4">
    <div className="absolute w-64 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />
    <div className="absolute w-64 h-4 bg-violet-500/10 blur-md rounded-full" />
  </div>
)

// Testimonials data
const testimonials = [
  { initials: 'AK', name: 'Aryan Kapoor', role: 'Founder, Flowlytics', color: 'from-violet-500 to-purple-600', text: 'We collected 14,000 signups before our public launch. LaunchForge made it stupidly easy.', metric: '14,000 signups' },
  { initials: 'SC', name: 'Sofia Chen', role: 'CEO, Nudge AI', color: 'from-cyan-500 to-blue-600', text: 'The referral system drove 60% of our waitlist growth. Nothing else even comes close.', metric: '60% referral growth' },
  { initials: 'MR', name: 'Marcus Reid', role: 'Co-founder, Stackr', color: 'from-emerald-500 to-teal-600', text: 'Launched in 20 minutes. Had 500 signups by morning. This product is insane.', metric: '500 signups overnight' }
]

// FAQ data
const faqItems = [
  { q: 'Is there a free trial?', a: 'Yes, 14 days free. No credit card required.' },
  { q: 'Can I use my own domain?', a: 'Yes, custom domains are supported on all plans.' },
  { q: 'How does the referral system work?', a: 'Each user gets a unique link. When they refer someone who signs up, you can reward them with early access or perks.' },
  { q: 'What email tools does LaunchForge integrate with?', a: 'Mailchimp, ConvertKit, Loops, and any tool that accepts a webhook.' },
  { q: 'Can I cancel anytime?', a: 'Yes, no lock-in. Cancel from your dashboard in one click.' }
]

const logos = ['Nova', 'Launchly', 'HyperSeed', 'Flux', 'Orbit', 'Catalyst']

const chartData = [
  { day: 'Mon', value: 120 }, { day: 'Tue', value: 340 }, { day: 'Wed', value: 280 },
  { day: 'Thu', value: 520 }, { day: 'Fri', value: 480 }, { day: 'Sat', value: 710 }, { day: 'Sun', value: 840 }
]

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [pricingPeriod, setPricingPeriod] = useState('monthly')
  const [openFaq, setOpenFaq] = useState(null)
  const [heroSubmitted, setHeroSubmitted] = useState(false)
  const [ctaSubmitted, setCtaSubmitted] = useState(false)
  const [countersVisible, setCountersVisible] = useState(false)
  const statsRef = useRef(null)

  const [activeModal, setActiveModal] = useState(null)
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' })

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setContactSubmitted(true)
    setContactForm({ name: '', email: '', message: '' })
    setTimeout(() => {
      setContactSubmitted(false)
    }, 5000)
  }

  const renderModalContent = () => {
    switch (activeModal) {
      case 'changelog':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-white/5 pb-4">
              <Calendar className="w-5 h-5 text-violet-400" />
              <div>
                <h4 className="font-bold text-white text-lg">v1.2.0 — May 2026</h4>
                <p className="text-gray-400 text-sm">Referral System v2.0 & Custom Rewards</p>
              </div>
            </div>
            <div className="space-y-4 text-gray-300 text-sm pl-8 border-l-2 border-violet-500/30">
              <p>• Added dynamic referral leaderboards to gamify the waitlist experience.</p>
              <p>• Built custom email triggers when users hit referral milestones (e.g. 5, 10, 25 refs).</p>
              <p>• Added basic fraud checks (IP checking and disposable email filtering).</p>
            </div>

            <div className="flex items-center gap-3 border-b border-white/5 pb-4 pt-2">
              <Calendar className="w-5 h-5 text-cyan-400" />
              <div>
                <h4 className="font-bold text-white text-lg">v1.1.5 — April 2026</h4>
                <p className="text-gray-400 text-sm">Integrations & Webhooks</p>
              </div>
            </div>
            <div className="space-y-4 text-gray-300 text-sm pl-8 border-l-2 border-cyan-500/30">
              <p>• Direct API webhooks to pipe signup data to Loops, ConvertKit, and Mailchimp.</p>
              <p>• Fast CSV export functionality directly from the waitlist dashboard.</p>
            </div>

            <div className="flex items-center gap-3 border-b border-white/5 pb-4 pt-2">
              <Calendar className="w-5 h-5 text-emerald-400" />
              <div>
                <h4 className="font-bold text-white text-lg">v1.0.0 — January 2026</h4>
                <p className="text-gray-400 text-sm">Official Beta Launch</p>
              </div>
            </div>
            <div className="space-y-4 text-gray-300 text-sm pl-8 border-l-2 border-emerald-500/30">
              <p>• First release featuring ultra-fast waitlist pages with glassmorphism design.</p>
              <p>• Simple referral link tracking and basic dashboard metrics.</p>
            </div>
          </div>
        )
      case 'roadmap':
        return (
          <div className="space-y-6">
            <div className="relative pl-8 border-l border-white/10 space-y-8">
              <div className="relative">
                <div className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full bg-violet-500 border-4 border-[#090b17]" />
                <h4 className="font-bold text-white flex items-center gap-2">Q3 2026 <span className="text-xs bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-full font-medium">In Design</span></h4>
                <p className="text-white font-medium mt-1">A/B Waitlist Campaign Testing</p>
                <p className="text-gray-400 text-sm mt-1">Run and compare multiple waitlist configurations, styles, and reward structures to see what converts best.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full bg-cyan-500 border-4 border-[#090b17]" />
                <h4 className="font-bold text-white flex items-center gap-2">Q4 2026 <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full font-medium">Planned</span></h4>
                <p className="text-white font-medium mt-1">Embeddable Hype Widgets</p>
                <p className="text-gray-400 text-sm mt-1">Paste a single script tag to embed LaunchForge waitlist forms and referral rewards widgets directly into your own Webflow, Next.js, or HTML site.</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#090b17]" />
                <h4 className="font-bold text-white flex items-center gap-2">Q1 2027 <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">Research</span></h4>
                <p className="text-white font-medium mt-1">Machine Learning Fraud Prevention</p>
                <p className="text-gray-400 text-sm mt-1">Identify bot rings and automated signups before they ruin your mailing list metrics, with automatic blacklists.</p>
              </div>
            </div>
          </div>
        )
      case 'about':
        return (
          <div className="space-y-6 text-gray-300 text-sm leading-relaxed">
            <p>
              LaunchForge was created by a small, agile group of product builders who were tired of rewriting the same boilerplate waitlist, email marketing integrations, and referral loops for every new project.
            </p>
            <p>
              We realized that pre-launch momentum is the single biggest predictor of a startup's success. Yet, founders were either wasting precious days coding these mechanisms from scratch or using rigid, generic forms that looked sloppy and killed conversions.
            </p>
            <p className="border-l-4 border-violet-500 pl-4 py-2 bg-white/[0.02] rounded-r-xl">
              We built LaunchForge to give startups a beautiful, modern, high-performance platform to collect signups, build dynamic referral systems, and create immense hype before their public launch.
            </p>
            <p>
              Today, we serve thousands of SaaS products, mobile apps, and developer tools, ensuring that when they hit the launch switch, they have an army of excited users ready to log in.
            </p>
          </div>
        )
      case 'blog':
        return (
          <div className="space-y-6">
            <div className="group cursor-pointer p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-violet-500/30 transition">
              <div className="flex gap-2 mb-2">
                <span className="text-xs bg-violet-500/10 text-violet-300 px-2.5 py-1 rounded-full font-medium">Growth</span>
                <span className="text-xs text-gray-500 self-center">5 min read</span>
              </div>
              <h4 className="font-bold text-white group-hover:text-violet-300 transition text-base">How we scaled our waitlist to 10,000 signups in 14 days</h4>
              <p className="text-gray-400 text-sm mt-1">A step-by-step breakdown of the referral loops and psychology we used to fuel explosive pre-launch growth.</p>
            </div>

            <div className="group cursor-pointer p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 transition">
              <div className="flex gap-2 mb-2">
                <span className="text-xs bg-cyan-500/10 text-cyan-300 px-2.5 py-1 rounded-full font-medium">Design</span>
                <span className="text-xs text-gray-500 self-center">4 min read</span>
              </div>
              <h4 className="font-bold text-white group-hover:text-cyan-300 transition text-base">Why generic forms kill conversions (and how to design for hype)</h4>
              <p className="text-gray-400 text-sm mt-1">Your waitlist page is the first touchpoint. Discover the impact of glassmorphism, social proof, and progress bars.</p>
            </div>

            <div className="group cursor-pointer p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 transition">
              <div className="flex gap-2 mb-2">
                <span className="text-xs bg-emerald-500/10 text-emerald-300 px-2.5 py-1 rounded-full font-medium">Strategy</span>
                <span className="text-xs text-gray-500 self-center">6 min read</span>
              </div>
              <h4 className="font-bold text-white group-hover:text-emerald-300 transition text-base">Crafting the perfect referral incentive structure</h4>
              <p className="text-gray-400 text-sm mt-1">How to choose rewards that motivate sharing without inviting spam signups or low-intent waitlist bloating.</p>
            </div>
          </div>
        )
      case 'careers':
        return (
          <div className="space-y-6">
            <p className="text-gray-400 text-sm">We are a fully-remote, fast-shipping team of designers and engineers. If you love building gorgeous SaaS products and empowering founders, join us!</p>
            
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <h4 className="font-bold text-white">Lead Frontend Engineer — React</h4>
                  <div className="flex gap-3 text-xs text-gray-500 mt-1">
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> Full-time</span>
                    <span>📍 Remote (Global)</span>
                  </div>
                </div>
                <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-xl self-start sm:self-center transition">Apply</button>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <h4 className="font-bold text-white">Senior Product Designer</h4>
                  <div className="flex gap-3 text-xs text-gray-500 mt-1">
                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> Full-time</span>
                    <span>📍 Remote (US/EU)</span>
                  </div>
                </div>
                <button className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-xl self-start sm:self-center transition">Apply</button>
              </div>
            </div>

            <div className="text-center pt-2 text-xs text-gray-500">
              Don't see your role? Reach out to <a href="mailto:careers@launchforge.com" className="text-violet-400 hover:underline">careers@launchforge.com</a>.
            </div>
          </div>
        )
      case 'contact':
        return (
          <div>
            {!contactSubmitted ? (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5">Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 text-sm transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 mb-1.5">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 text-sm transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-400 mb-1.5">Message</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="Tell us what you're building or ask any questions..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-violet-500 text-sm transition"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-violet-600 to-violet-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:opacity-95 transition"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center p-8 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-300"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-3">
                  <Check className="w-6 h-6 text-emerald-400" />
                </div>
                <h4 className="font-bold text-white text-lg">Message Sent Successfully!</h4>
                <p className="text-gray-400 text-sm mt-1 max-w-xs">Thanks for reaching out! A LaunchForge launch specialist will get back to you within 24 hours.</p>
              </motion.div>
            )}
          </div>
        )
      default:
        return null
    }
  }


  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  const mouseGlowRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (mouseGlowRef.current) {
        const x = e.clientX - 300
        const y = e.clientY - 300
        mouseGlowRef.current.style.transform = `translate(${x}px, ${y}px)`
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) setCountersVisible(true) },
      { threshold: 0.3 }
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  const handleEmailSubmit = (e, setSubmitted) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const count1 = useCountUp(12481, 2000, countersVisible)
  const count2 = useCountUp(430, 2000, countersVisible)
  const count3 = useCountUp(1200, 2000, countersVisible)

  return (
    <div className="relative min-h-screen">
      {/* Mouse Follow Glow */}
      <div ref={mouseGlowRef} className="fixed pointer-events-none z-0 w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)', top: 0, left: 0 }} />

      {/* Scroll Progress Bar */}
      <motion.div style={{ scaleX, transformOrigin: '0%' }} className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 to-cyan-400 z-[100]" />

      {/* Noise Overlay */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none', opacity: 0.035, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '128px 128px' }} />

      {/* Aurora Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="hidden md:block">
          <motion.div className="absolute w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-3xl" animate={{ x: [0, 100, -50, 0], y: [0, -80, 50, 0] }} transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }} style={{ top: -200, left: -100 }} />
          <motion.div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-600/15 blur-3xl" animate={{ x: [0, -80, 40, 0], y: [0, 100, -60, 0] }} transition={{ repeat: Infinity, duration: 16, ease: 'easeInOut' }} style={{ bottom: -100, right: -100 }} />
          <motion.div className="absolute w-[400px] h-[400px] rounded-full bg-indigo-600/8 blur-3xl" animate={{ x: [0, 60, -40, 0], y: [0, -40, 60, 0] }} transition={{ repeat: Infinity, duration: 20, ease: 'easeInOut' }} style={{ top: '40%', left: '50%' }} />
        </div>
        {/* Mobile — static lightweight glows, no animation */}
        <div className="block md:hidden">
          <div className="absolute w-[300px] h-[300px] rounded-full bg-violet-600/15 blur-2xl" style={{ top: -50, left: -50 }} />
          <div className="absolute w-[250px] h-[250px] rounded-full bg-cyan-600/10 blur-2xl" style={{ bottom: -50, right: -50 }} />
        </div>
      </div>

      {/* Sticky Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#060816]/80 backdrop-blur-md border-b border-white/10 py-1' : 'bg-transparent py-2'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between relative">

          {/* Mobile nav — logo + Join button, no nav links */}
          <div className="md:hidden flex items-center justify-between w-full py-2">
            <a href="#" className="flex items-center">
              <img
                src="/Logo_without_text.png"
                alt="LaunchForge"
                style={{ height: '32px', width: 'auto' }}
              />
            </a>
            <a href="#cta">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2 bg-white text-[#060816] rounded-full font-semibold text-sm"
              >
                Join
              </motion.button>
            </a>
          </div>

          {/* Desktop: Logo pinned left */}
          <a href="#" className="hidden md:flex items-center flex-shrink-0 z-10">
            <img
              src="/Logo_with_text.png"
              alt="LaunchForge"
              className="hidden md:block w-auto"
              style={{ height: '120px', marginTop: '-28px', marginBottom: '-28px', marginLeft: '-24px' }}
            />
          </a>

          {/* Desktop: Nav links absolutely centred */}
          <nav className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
            <a href="#features" className="text-white/60 hover:text-white transition text-sm font-medium">Features</a>
            <a href="#pricing" className="text-white/60 hover:text-white transition text-sm font-medium">Pricing</a>
            <a href="#faq" className="text-white/60 hover:text-white transition text-sm font-medium">FAQ</a>
          </nav>

          {/* Desktop: Right side — Join Waitlist button */}
          <div className="hidden md:block">
            <a href="#cta">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 bg-white text-[#060816] rounded-full font-semibold text-sm"
                style={{ boxShadow: '0 0 20px rgba(139, 92, 246, 0.4)' }}
              >
                Join Waitlist
              </motion.button>
            </a>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <FadeInSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-violet-light text-sm mb-8">
              <span>🚀</span> Early-access launch platform for startups
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6" style={{ background: 'linear-gradient(90deg, #8b5cf6, #3b82f6, #06b6d4, #8b5cf6)', backgroundSize: '300% 100%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'shimmer 4s linear infinite' }}>
              Launch faster.<br /><span className="text-white">Build hype before your product ships.</span>
            </h1>

            <p className="text-lg text-gray-400 max-w-lg mb-10">Collect waitlist signups, unlock invite-only access, track conversions, and create launch momentum from a single dashboard.</p>

            {!heroSubmitted ? (
              <form onSubmit={(e) => handleEmailSubmit(e, setHeroSubmitted)} className="flex flex-col sm:flex-row gap-4 mb-12">
                <input type="email" placeholder="Enter your email" required className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition" />
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} type="submit" className="px-8 py-4 bg-gradient-to-r from-violet-600 to-violet-700 text-white font-semibold rounded-2xl" style={{ boxShadow: '0 0 30px rgba(139, 92, 246, 0.3)' }}>Get Early Access</motion.button>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 mb-12">
                <Check className="w-5 h-5" /><span>You're on the list! We'll be in touch soon.</span>
              </motion.div>
            )}

            <div ref={statsRef} className="flex flex-wrap gap-10">
              <div><div className="text-4xl font-extrabold">{count1.toLocaleString()}</div><div className="text-gray-400 text-sm mt-1">Waitlist Signups</div></div>
              <div><div className="text-4xl font-extrabold">{count2.toLocaleString()}%</div><div className="text-gray-400 text-sm mt-1">Avg. Launch Growth</div></div>
              <div><div className="text-4xl font-extrabold">{count3.toLocaleString()}+</div><div className="text-gray-400 text-sm mt-1">Founders Joined</div></div>
            </div>
          </FadeInSection>

          {/* Dashboard */}
          <FadeInSection delay={0.2}>
            <div className="relative">
              <div className="hidden lg:block absolute -top-5 -left-16 z-10">
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 shadow-xl text-sm font-medium text-white">+1,284 signups today 🚀</motion.div>
              </div>
              <div className="hidden lg:block absolute bottom-10 -right-12 z-10">
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 shadow-xl text-sm font-medium text-white">42% invite conversion 📈</motion.div>
              </div>
              <div className="hidden lg:block absolute top-20 -right-16 z-10">
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 shadow-xl text-sm font-medium text-white">Referral boost active ✨</motion.div>
              </div>

              <div className="relative bg-[#0b1022] border border-white/10 rounded-[30px] p-8">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="text-gray-400 text-sm">Active Campaign</div>
                    <div className="text-2xl font-bold mt-1 flex items-center gap-2">AI Startup Launch<span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span></span></div>
                  </div>
                  <div className="px-4 py-2 bg-emerald-500/15 border border-emerald-500/30 rounded-full text-emerald-400 text-sm font-semibold">Live</div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-4">
                  <div className="flex justify-between text-sm text-gray-400 mb-3"><span>Waitlist Progress</span><span>78%</span></div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: '78%' }} transition={{ duration: 1.5, ease: 'easeOut' }} className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full" style={{ boxShadow: '0 0 10px rgba(139,92,246,0.5)' }} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6"><div className="text-gray-400 text-sm mb-2">Today's Signups</div><div className="text-3xl font-bold">1,284</div></div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6"><div className="text-gray-400 text-sm mb-2">Invite Conversions</div><div className="text-3xl font-bold text-cyan-400">42%</div></div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                  <div className="text-gray-400 text-sm mb-4">Signups This Week</div>
                  <div className="h-20">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <defs><linearGradient id="chartGradient" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#8b5cf6" /><stop offset="100%" stopColor="#06b6d4" /></linearGradient></defs>
                        <Line type="monotone" dataKey="value" stroke="url(#chartGradient)" strokeWidth={3} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-violet-500/10 to-cyan-500/10 border border-white/10 rounded-2xl p-6 mt-4">
                  <div className="text-violet-light text-sm mb-4">Traffic Sources</div>
                  {[{ label: 'Organic', value: 68 }, { label: 'Referral', value: 42 }, { label: 'Direct', value: 24 }].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 mb-2">
                      <span className="text-gray-400 text-sm w-16">{item.label}</span>
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-violet-500 to-cyan-400 rounded-full" style={{ width: `${item.value}%` }} /></div>
                      <span className="text-gray-400 text-sm w-10">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <GlowDivider />

      {/* Social Proof - Animated Marquee */}
      <section className="py-20 border-y border-white/10 relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#060816] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#060816] to-transparent z-10 pointer-events-none" />
        <div className="text-center text-gray-500 text-sm uppercase tracking-widest mb-12">Trusted by fast-growing startups</div>
        <div className="overflow-hidden">
          <motion.div className="flex gap-6" animate={{ x: ['0%', '-50%'] }} transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}>
            {[...logos, ...logos].map((logo, i) => (<div key={i} className="flex-shrink-0 flex items-center justify-center h-16 w-36 rounded-xl border border-white/10 bg-white/5 text-gray-400 font-semibold hover:text-white hover:border-white/20 transition">{logo}</div>))}
          </motion.div>
        </div>
      </section>

      <GlowDivider />

      {/* Features */}
      <section id="features" className="py-32 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeInSection><div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-extrabold mb-4">Everything you need for launch day</h2><p className="text-gray-400 text-lg max-w-xl mx-auto">Replace spreadsheets, forms, and messy workflows with a single launch operating system.</p></div></FadeInSection>
          <div className="grid md:grid-cols-3 gap-6">
            <FadeInSection delay={0.1}><div className="group bg-white/[0.02] border border-white/10 rounded-3xl p-8 transition-all hover:-translate-y-1 hover:border-violet-500/40"><div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 border border-violet-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Rocket className="w-6 h-6 text-violet-400" /></div><h3 className="text-xl font-bold mb-3">Waitlist Pages</h3><p className="text-gray-400 leading-relaxed">Create stunning launch pages optimized for conversions in minutes. Custom domains, branded designs, and built-in analytics.</p></div></FadeInSection>
            <FadeInSection delay={0.2}><div className="group bg-white/[0.02] border border-white/10 rounded-3xl p-8 transition-all hover:-translate-y-1 hover:border-cyan-500/40"><div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 border border-cyan-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Users className="w-6 h-6 text-cyan-400" /></div><h3 className="text-xl font-bold mb-3">Referral System</h3><p className="text-gray-400 leading-relaxed">Turn your audience into growth engines with built-in referral rewards. Gamify your waitlist and unlock viral growth.</p></div></FadeInSection>
            <FadeInSection delay={0.3}><div className="group bg-white/[0.02] border border-white/10 rounded-3xl p-8 transition-all hover:-translate-y-1 hover:border-emerald-500/40"><div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><BarChart3 className="w-6 h-6 text-emerald-400" /></div><h3 className="text-xl font-bold mb-3">Analytics</h3><p className="text-gray-400 leading-relaxed">Track traffic, signups, conversions, and launch performance live. Know exactly what's working and optimize.</p></div></FadeInSection>
          </div>
        </div>
      </section>

      <GlowDivider />

      {/* Testimonials */}
      <section className="py-32 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <FadeInSection><div className="text-center mb-16"><h2 className="text-4xl md:text-5xl font-extrabold mb-4">Founders love LaunchForge</h2><p className="text-gray-400 text-lg max-w-xl mx-auto">Join thousands of founders who've built their waitlist with us.</p></div></FadeInSection>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, i) => (
              <FadeInSection key={i} delay={0.1 * i}>
                <motion.div whileHover={{ y: -4, borderColor: 'rgba(139,92,246,0.3)' }} className="bg-white/[0.03] border border-white/10 backdrop-blur-sm rounded-[28px] p-8 h-full">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-lg font-bold mb-6`}>{item.initials}</div>
                  <p className="text-gray-300 mb-6 leading-relaxed">"{item.text}"</p>
                  <div className="flex items-center justify-between">
                    <div><div className="font-semibold">{item.name}</div><div className="text-gray-500 text-sm">{item.role}</div></div>
                    <div className="bg-emerald-500/10 text-emerald-300 text-xs px-3 py-1 rounded-full">{item.metric}</div>
                  </div>
                </motion.div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      <GlowDivider />

      {/* Pricing */}
      <section id="pricing" className="py-32 px-6 md:px-16" style={{ scrollMarginTop: '100px' }}>
        <div className="max-w-7xl mx-auto">
          <FadeInSection><div className="text-center mb-12"><div className="inline-block px-4 py-2 bg-violet-500/20 text-violet-200 text-sm rounded-full border border-violet-500/30 mb-6">Simple pricing</div><h2 className="text-4xl md:text-5xl font-extrabold mb-4">One plan. Everything included.</h2><p className="text-gray-400 text-lg max-w-xl mx-auto">No complicated tiers. Start collecting signups and building launch momentum immediately.</p></div></FadeInSection>

          <FadeInSection delay={0.1}>
            <div className="flex items-center justify-center gap-4 mb-12">
              <span className={pricingPeriod === 'monthly' ? 'text-white' : 'text-gray-500'}>Monthly</span>
              <button onClick={() => setPricingPeriod(pricingPeriod === 'monthly' ? 'yearly' : 'monthly')} className="relative w-14 h-7 bg-white/10 rounded-full p-1">
                <motion.div animate={{ x: pricingPeriod === 'monthly' ? 0 : 28 }} className="w-5 h-5 bg-white rounded-full" />
              </button>
              <span className={pricingPeriod === 'yearly' ? 'text-white' : 'text-gray-500'}>
                Yearly <span className="ml-2 text-emerald-400 text-xs font-semibold">Save 20%</span>
              </span>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="max-w-lg mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-[32px] opacity-25 blur-xl" />
              <div className="relative bg-[#0b1022] border border-white/10 rounded-[30px] p-12" style={{ boxShadow: '0 0 60px rgba(139,92,246,0.15)' }}>
                <div className="text-center mb-8">
                  <div className="inline-block px-4 py-2 bg-violet-500/20 text-violet-200 text-xs rounded-full border border-violet-500/30 mb-4">Most Popular</div>
                  <div className="text-xl font-semibold mb-4">LaunchForge Pro</div>
                  <div className="flex items-baseline justify-center gap-1"><span className="text-5xl font-extrabold">${pricingPeriod === 'monthly' ? 29 : 23}</span><span className="text-gray-500">/month</span></div>
                  {pricingPeriod === 'yearly' && <div className="text-gray-500 text-sm mt-2">Billed $276/year</div>}
                </div>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {['Unlimited waitlists', 'Custom domains', 'Referral campaigns', 'Analytics dashboard', 'Email integrations', 'Priority support'].map((feature, i) => (<div key={i} className="flex items-center gap-3 text-gray-400"><Check className="w-4 h-4 text-emerald-400 flex-shrink-0" /><span>{feature}</span></div>))}
                </div>
                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="w-full py-5 bg-white text-[#060816] font-bold rounded-2xl text-lg">Start Free Trial</motion.button>
                <div className="text-center mt-6 text-gray-500 text-sm">✓ 14-day free trial · No credit card required · Cancel anytime</div>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <div id="faq" className="max-w-2xl mx-auto mt-16" style={{ scrollMarginTop: '140px' }}>
              <h3 className="text-xl font-bold text-center mb-8">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {faqItems.map((item, i) => (
                  <div key={i} className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-6 py-4 flex items-center justify-between text-left">
                      <span className="font-medium">{item.q}</span>
                      <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} className="text-gray-500">▼</motion.span>
                    </button>
                    <AnimatePresence>
                      {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: -4 }}
                        animate={{ height: 'auto', opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: -4 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-gray-400 leading-relaxed border-t border-white/5">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      <GlowDivider />

      {/* CTA */}
      <section id="cta" className="py-32 px-6 md:px-16" style={{ scrollMarginTop: '100px' }}>
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <div className="bg-gradient-to-br from-violet-500/15 to-cyan-500/10 border border-white/10 rounded-[40px] p-16 text-center">
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Your launch deserves more than a Google Form.</h2>
              <p className="text-gray-400 text-lg mb-10">Join hundreds of founders building anticipation before launch day.</p>
              {!ctaSubmitted ? (
                <form onSubmit={(e) => handleEmailSubmit(e, setCtaSubmitted)} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input type="email" placeholder="Founder email" required className="flex-1 px-6 py-4 bg-black/30 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 transition" />
                  <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} type="submit" className="px-8 py-4 bg-gradient-to-r from-violet-600 to-violet-700 text-white font-semibold rounded-2xl" style={{ boxShadow: '0 0 30px rgba(139, 92, 246, 0.3)' }}>Reserve Spot</motion.button>
                </form>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 max-w-md mx-auto">
                  <Check className="w-5 h-5" /><span>You're on the list! We'll be in touch soon.</span>
                </motion.div>
              )}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-8 md:px-16 py-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div>
              {/* Desktop footer logo */}
              <img
                src="/Logo_with_text.png"
                alt="LaunchForge"
                className="hidden md:block w-auto mb-4"
                style={{ height: '130px', marginLeft: '-16px', marginTop: '-20px', marginBottom: '8px' }}
              />
              {/* Mobile footer logo — with text version */}
              <img
                src="/Logo_with_text.png"
                alt="LaunchForge"
                className="block md:hidden w-auto mb-4"
                style={{ height: '64px' }}
              />
              <p className="text-gray-500 text-sm">Built for founders, by founders.</p></div>
          <div><div className="text-gray-400 text-xs uppercase tracking-widest mb-4">Product</div><div className="flex flex-col gap-3 items-start"><a href="#features" className="text-gray-500 hover:text-white transition text-sm">Features</a><a href="#pricing" className="text-gray-500 hover:text-white transition text-sm">Pricing</a><button onClick={() => setActiveModal('changelog')} className="text-gray-500 hover:text-white transition text-sm text-left">Changelog</button><button onClick={() => setActiveModal('roadmap')} className="text-gray-500 hover:text-white transition text-sm text-left">Roadmap</button></div></div>
          <div><div className="text-gray-400 text-xs uppercase tracking-widest mb-4">Company</div><div className="flex flex-col gap-3 items-start"><button onClick={() => setActiveModal('about')} className="text-gray-500 hover:text-white transition text-sm text-left">About Us</button><button onClick={() => setActiveModal('blog')} className="text-gray-500 hover:text-white transition text-sm text-left">Blog</button><button onClick={() => setActiveModal('careers')} className="text-gray-500 hover:text-white transition text-sm text-left">Careers</button><button onClick={() => setActiveModal('contact')} className="text-gray-500 hover:text-white transition text-sm text-left">Contact</button></div></div>
          <div><div className="text-gray-400 text-xs uppercase tracking-widest mb-4">Social</div><div className="flex gap-4"><a href="https://twitter.com/launchforge" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition"><Twitter className="w-5 h-5" /></a><a href="https://github.com/launchforge" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition"><Github className="w-5 h-5" /></a><a href="https://linkedin.com/company/launchforge" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition"><Linkedin className="w-5 h-5" /></a></div></div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-sm">
          <span>© {new Date().getFullYear()} LaunchForge. All rights reserved.</span><span>Made with ❤️ for founders everywhere.</span>
        </div>
      </footer>

      {/* Interactive Information Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="relative w-full max-w-xl bg-[#090b17] border border-white/10 rounded-[32px] p-6 md:p-10 shadow-2xl z-10 overflow-hidden"
              style={{ boxShadow: '0 0 50px rgba(139,92,246,0.15)' }}
            >
              {/* Top ambient glow inside modal */}
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-violet-600/10 blur-3xl rounded-full pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:border-white/20 flex items-center justify-center text-gray-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-violet-400">LaunchForge Info</span>
                <h3 className="text-3xl font-black mt-1 capitalize text-white">
                  {activeModal === 'about' ? 'About Us' : activeModal}
                </h3>
                {activeModal === 'changelog' && <p className="text-gray-500 text-sm mt-1">The latest updates and product milestones.</p>}
                {activeModal === 'roadmap' && <p className="text-gray-500 text-sm mt-1">Our upcoming timeline & feature prioritization.</p>}
                {activeModal === 'about' && <p className="text-gray-500 text-sm mt-1">Created by founders, for founders.</p>}
                {activeModal === 'blog' && <p className="text-gray-500 text-sm mt-1">Guides and insights to accelerate your startup launch.</p>}
                {activeModal === 'careers' && <p className="text-gray-500 text-sm mt-1">Join the remote-first LaunchForge team.</p>}
                {activeModal === 'contact' && <p className="text-gray-500 text-sm mt-1">Send a message to our launch experts.</p>}
              </div>

              {/* Scrollable Content Area */}
              <div className="max-h-[60vh] overflow-y-auto pr-1">
                {renderModalContent()}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}