import { motion } from 'motion/react';
import { 
  Play, 
  Users, 
  Globe, 
  DollarSign, 
  Target, 
  TrendingUp, 
  Award, 
  Video, 
  Smartphone, 
  Briefcase,
  ChevronDown,
  Star,
  ArrowRight,
  Menu,
  X,
  CheckCircle
} from 'lucide-react';
import { useState } from 'react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.2 }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [currentPage, setCurrentPage] = useState<'home' | 'apply'>('home');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitted'>('idle');

  const handleApplyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentPage('apply');
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentPage('home');
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitted');
  };

  const faqs = [
    {
      question: "What does your talent management service include?",
      answer: "We provide end-to-end support including profile optimization, content strategy, audience growth techniques, brand deal negotiations, and dedicated 1-on-1 mentorship."
    },
    {
      question: "Who can apply to join PrimeWave Agency?",
      answer: "We welcome passionate creators from all niches—gaming, lifestyle, fitness, music, art, and more. Whether you're just starting out or already have an established audience, we have programs tailored for you."
    },
    {
      question: "Do you work with global talent?",
      answer: "Yes! We are a global agency and work with creators from all over the world. Our network spans across North America, Europe, Asia, and beyond."
    },
    {
      question: "Which platforms do you support?",
      answer: "We support major live streaming and content platforms including Twitch, YouTube Live, TikTok Live, Kick, and Instagram."
    },
    {
      question: "Is there any joining or registration fee?",
      answer: "Absolutely not. We never charge our creators a joining fee. We only succeed when you succeed."
    },
    {
      question: "How do payouts work?",
      answer: "Payouts are processed securely and transparently on a monthly basis. We support various payment methods including direct bank transfer, PayPal, and Payoneer depending on your region."
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 font-sans selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" onClick={handleHomeClick} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Play className="w-4 h-4 text-white fill-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">PrimeWave</span>
          </a>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
            <a href="#about" onClick={currentPage === 'apply' ? handleHomeClick : undefined} className="hover:text-white transition-colors">About Us</a>
            <a href="#services" onClick={currentPage === 'apply' ? handleHomeClick : undefined} className="hover:text-white transition-colors">What We Do</a>
            <a href="#benefits" onClick={currentPage === 'apply' ? handleHomeClick : undefined} className="hover:text-white transition-colors">Benefits</a>
            <a href="#testimonials" onClick={currentPage === 'apply' ? handleHomeClick : undefined} className="hover:text-white transition-colors">Testimonials</a>
            <a href="#faq" onClick={currentPage === 'apply' ? handleHomeClick : undefined} className="hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="hidden md:block">
            <button onClick={handleApplyClick} className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-neutral-200 transition-colors">
              Apply Now
            </button>
          </div>

          <button 
            className="md:hidden p-2 text-neutral-400 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-neutral-900 border-b border-white/10 p-6 flex flex-col gap-4 shadow-2xl"
          >
            <a href="#about" onClick={(e) => { currentPage === 'apply' && handleHomeClick(e); setIsMenuOpen(false); }} className="text-lg font-medium text-neutral-300 hover:text-white">About Us</a>
            <a href="#services" onClick={(e) => { currentPage === 'apply' && handleHomeClick(e); setIsMenuOpen(false); }} className="text-lg font-medium text-neutral-300 hover:text-white">What We Do</a>
            <a href="#benefits" onClick={(e) => { currentPage === 'apply' && handleHomeClick(e); setIsMenuOpen(false); }} className="text-lg font-medium text-neutral-300 hover:text-white">Benefits</a>
            <a href="#testimonials" onClick={(e) => { currentPage === 'apply' && handleHomeClick(e); setIsMenuOpen(false); }} className="text-lg font-medium text-neutral-300 hover:text-white">Testimonials</a>
            <a href="#faq" onClick={(e) => { currentPage === 'apply' && handleHomeClick(e); setIsMenuOpen(false); }} className="text-lg font-medium text-neutral-300 hover:text-white">FAQ</a>
            <button onClick={handleApplyClick} className="bg-white text-black px-6 py-3 rounded-full text-base font-semibold mt-4 w-full">
              Apply Now
            </button>
          </motion.div>
        )}
      </nav>

      {currentPage === 'home' ? (
        <>
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(147,51,234,0.15),transparent_50%)]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-indigo-300 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Now accepting new creators
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8"
            >
              Join a Global Network of <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Elite Streamers</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-neutral-400 leading-relaxed mb-10 max-w-2xl"
            >
              We recruit streamers and influencers worldwide, providing professional guidance, tools, and access to top platforms to help you grow faster and earn globally.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button onClick={handleApplyClick} className="bg-white text-black px-8 py-4 rounded-full text-base font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 group">
                Become a Streamer
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a href="#about" onClick={currentPage === 'apply' ? handleHomeClick : undefined} className="px-8 py-4 rounded-full text-base font-semibold border border-white/20 hover:bg-white/5 transition-colors flex items-center justify-center gap-2">
                Learn More
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 border-y border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4"
          >
            {[
              { icon: Award, label: "Trusted & Experienced", sub: "Reliable global network" },
              { icon: Users, label: "12,000+ Active", sub: "Streamers worldwide" },
              { icon: Globe, label: "Worldwide Presence", sub: "Global opportunities" },
              { icon: DollarSign, label: "Earn Money Online", sub: "Start earning today" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeIn} className="flex flex-col items-center text-center md:items-start md:text-left gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">{stat.label}</h4>
                  <p className="text-sm text-neutral-400 mt-1">{stat.sub}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeIn} initial="initial" whileInView="whileInView">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Who We Are</h2>
              <p className="text-lg text-neutral-400 leading-relaxed mb-6">
                PrimeWave Agency is a high-performing international agency with thousands of hosts across the globe. Our mission is to empower talent with real opportunities, top-tier management, and long-term growth.
              </p>
              <p className="text-lg text-neutral-400 leading-relaxed mb-8">
                We connect talent and platforms with a transparent, scalable ecosystem designed to maximize your potential and revenue.
              </p>
              <button className="text-indigo-400 font-medium flex items-center gap-2 hover:text-indigo-300 transition-colors group">
                Read our full story
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
            <motion.div 
              variants={fadeIn} 
              initial="initial" 
              whileInView="whileInView"
              className="relative"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2000&auto=format&fit=crop" 
                  alt="Streaming setup" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950/80 via-transparent to-transparent" />
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-neutral-900 border border-white/10 p-6 rounded-2xl shadow-2xl max-w-[240px] hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-neutral-900 bg-neutral-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Avatar" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm font-bold">500+</div>
                </div>
                <p className="text-xs text-neutral-400 font-medium">New creators joined this month</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section id="services" className="py-24 md:py-32 bg-neutral-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            variants={fadeIn} 
            initial="initial" 
            whileInView="whileInView"
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">What We Do</h2>
            <p className="text-lg text-neutral-400">
              We provide a comprehensive suite of services to take your streaming career to the next level.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Target,
                title: "Talent Recruitment",
                desc: "We identify and onboard talented streamers worldwide across gaming, lifestyle, arts, fitness, and more. Our platforms enable creators to monetize globally."
              },
              {
                icon: TrendingUp,
                title: "Talent Management",
                desc: "We provide end-to-end talent management, marketing strategies, performance optimization, and data-driven growth to ensure sustainable digital careers."
              },
              {
                icon: Briefcase,
                title: "Brand Partnerships",
                desc: "We connect our creators with top brands for sponsorships and collaborations, opening up new revenue streams beyond standard platform monetization."
              }
            ].map((service, i) => (
              <motion.div 
                key={i} 
                variants={fadeIn}
                className="bg-neutral-950 border border-white/10 p-8 rounded-3xl hover:border-indigo-500/50 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Marketing & Promotions */}
      <section id="benefits" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              variants={fadeIn} 
              initial="initial" 
              whileInView="whileInView"
              className="order-2 md:order-1 relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-8">
                  <div className="bg-neutral-900 rounded-3xl p-6 border border-white/10">
                    <Video className="w-8 h-8 text-indigo-400 mb-4" />
                    <h4 className="font-bold mb-2">Live Streaming</h4>
                    <p className="text-sm text-neutral-400">Access to premium platform features.</p>
                  </div>
                  <div className="aspect-square rounded-3xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1561736778-92e52a7769ef?q=80&w=1000&auto=format&fit=crop" alt="Creator" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="aspect-square rounded-3xl overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1516280440503-6c9814154627?q=80&w=1000&auto=format&fit=crop" alt="Setup" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="bg-neutral-900 rounded-3xl p-6 border border-white/10">
                    <Smartphone className="w-8 h-8 text-purple-400 mb-4" />
                    <h4 className="font-bold mb-2">Mobile Ready</h4>
                    <p className="text-sm text-neutral-400">Stream from anywhere, anytime.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="initial"
              whileInView="whileInView"
              className="order-1 md:order-2"
            >
              <motion.h2 variants={fadeIn} className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                Marketing & Promotions
              </motion.h2>
              <motion.p variants={fadeIn} className="text-lg text-neutral-400 mb-10">
                Grow faster with global exposure, monetization opportunities, and flexible work options designed for modern creators.
              </motion.p>

              <div className="space-y-8">
                {[
                  {
                    title: "Build A Global Community",
                    desc: "Join PrimeWave and connect with a worldwide network of creators. Collaborate with top live-streaming apps and reach a global audience."
                  },
                  {
                    title: "Content Monetization",
                    desc: "Monetize your talent through trusted live-streaming platforms. Earn rewards and income that can be withdrawn as real money."
                  },
                  {
                    title: "Work Flexibility",
                    desc: "Work anytime, anywhere. All you need is your setup & internet to start earning and maintain work-life balance."
                  }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeIn} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-1">
                      <div className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-neutral-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 md:py-32 bg-neutral-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            variants={fadeIn} 
            initial="initial" 
            whileInView="whileInView"
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">What Our Streamers Say</h2>
            <p className="text-lg text-neutral-400">
              Real experiences from creators who grew, earned, and scaled with us.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                name: "Alex R.",
                role: "Gaming Streamer",
                content: "PrimeWave Agency helped me grow my audience quickly. Their support team is always available and professional.",
                img: "https://i.pravatar.cc/150?img=11"
              },
              {
                name: "Sarah M.",
                role: "Lifestyle Creator",
                content: "I started with zero followers and now I earn consistently. The training and management are top-class.",
                img: "https://i.pravatar.cc/150?img=5"
              },
              {
                name: "Jordan T.",
                role: "Influencer",
                content: "They guided me on branding and monetization. My growth doubled within just 3 months of joining.",
                img: "https://i.pravatar.cc/150?img=33"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i} 
                variants={fadeIn}
                className="bg-neutral-950 border border-white/10 p-8 rounded-3xl"
              >
                <div className="flex gap-1 mb-6 text-yellow-500">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-neutral-300 leading-relaxed mb-8 text-lg">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.img} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-neutral-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div 
            variants={fadeIn} 
            initial="initial" 
            whileInView="whileInView"
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Frequently Asked Questions</h2>
            <p className="text-lg text-neutral-400">
              Clear answers to common questions about joining PrimeWave.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="space-y-4"
          >
            {faqs.map((faq, i) => (
              <motion.div 
                key={i} 
                variants={fadeIn}
                className="border border-white/10 bg-neutral-900/30 rounded-2xl overflow-hidden"
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-semibold text-lg pr-8">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-neutral-400 leading-relaxed">{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop')] opacity-20 mix-blend-overlay object-cover" />
        
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Ready to elevate your streaming career?
          </h2>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            Join thousands of successful creators who have scaled their audience and income with PrimeWave Agency.
          </p>
          <button onClick={handleApplyClick} className="bg-white text-indigo-600 px-10 py-5 rounded-full text-lg font-bold hover:bg-neutral-100 transition-colors shadow-xl hover:shadow-2xl hover:-translate-y-1 duration-300">
            Apply to Join Now
          </button>
        </div>
      </section>
      </>
      ) : (
        <section className="pt-32 pb-20 min-h-screen">
          <div className="max-w-3xl mx-auto px-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-neutral-900 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
            >
              {formStatus === 'idle' ? (
                <>
                  <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Apply to PrimeWave</h2>
                    <p className="text-neutral-400">Fill out the form below and our talent team will get back to you within 48 hours.</p>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-neutral-300">Full Name</label>
                      <input required type="text" id="name" className="w-full bg-neutral-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-neutral-300">Email Address</label>
                      <input required type="email" id="email" className="w-full bg-neutral-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" placeholder="john@example.com" />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-neutral-300">Phone Number</label>
                      <input required type="tel" id="phone" className="w-full bg-neutral-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" placeholder="+1 (555) 000-0000" />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="address" className="text-sm font-medium text-neutral-300">Street Address</label>
                      <input required type="text" id="address" className="w-full bg-neutral-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" placeholder="123 Creator St, Apt 4B" />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="state" className="text-sm font-medium text-neutral-300">State / Province</label>
                      <input required type="text" id="state" className="w-full bg-neutral-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" placeholder="California" />
                    </div>
                    
                    <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-500 transition-colors mt-8">
                      Submit Application
                    </button>
                  </form>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Application Received!</h3>
                  <p className="text-neutral-400 mb-8">Thank you for applying to PrimeWave Agency. Our talent team will review your profile and contact you shortly.</p>
                  <button 
                    onClick={handleHomeClick}
                    className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-neutral-200 transition-colors"
                  >
                    Return to Home
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-neutral-950 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Play className="w-3 h-3 text-white fill-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">PrimeWave Agency</span>
            </div>
            
            <div className="flex gap-6 text-sm text-neutral-400">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
          <div className="mt-8 text-center text-sm text-neutral-600">
            &copy; {new Date().getFullYear()} PrimeWave Agency. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
