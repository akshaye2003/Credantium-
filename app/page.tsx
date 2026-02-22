"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ScrollReveal } from "@/components/scroll-reveal"
import { SpotlightCard } from "@/components/spotlight-card"
import { GradientBackground } from "@/components/gradient-background"
import { 
  ArrowRight, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Phone,
  Mail,
  Building2,
  Globe,
  User,
  Sparkles,
  Zap,
  TrendingUp,
  Shield
} from "lucide-react"

// Navigation
function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2">
            <Image 
              src="/images/design-mode/credantium-logo.png" 
              alt="Credantium" 
              width={40} 
              height={40} 
              className="h-10 w-auto"
            />
            <span className="font-semibold text-lg tracking-wide text-foreground">Credantium</span>
          </button>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("services")} className="nav-link text-sm text-muted-foreground hover:text-foreground transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("process")} className="nav-link text-sm text-muted-foreground hover:text-foreground transition-colors">
              Process
            </button>
            <button onClick={() => scrollToSection("faq")} className="nav-link text-sm text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </button>
            <button onClick={() => scrollToSection("contact")} className="nav-link text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </button>
          </div>

          <div className="hidden md:block">
            <Button onClick={() => scrollToSection("contact")} size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
              Send Enquiry
            </Button>
          </div>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 space-y-2">
            <button onClick={() => scrollToSection("services")} className="block w-full text-left py-2 text-sm text-muted-foreground hover:text-foreground">
              Services
            </button>
            <button onClick={() => scrollToSection("process")} className="block w-full text-left py-2 text-sm text-muted-foreground hover:text-foreground">
              Process
            </button>
            <button onClick={() => scrollToSection("faq")} className="block w-full text-left py-2 text-sm text-muted-foreground hover:text-foreground">
              FAQ
            </button>
            <button onClick={() => scrollToSection("contact")} className="block w-full text-left py-2 text-sm text-muted-foreground hover:text-foreground">
              Contact
            </button>
            <Button onClick={() => scrollToSection("contact")} className="w-full mt-2 bg-primary text-primary-foreground">
              Send Enquiry
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}

// Hero Section
function HeroSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-3xl mx-auto text-center">
        <div className="hero-badge inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-primary/10 text-primary text-sm font-medium mb-6 animate-fade-in">
          <Sparkles size={14} />
          AI & Automation Agency
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight mb-5 animate-fade-in leading-[1.15] text-foreground">
          Custom AI & Automation
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground font-medium mb-4 animate-fade-in-delay">
          Intelligent systems for real business problems
        </p>
        
        <p className="text-base text-muted-foreground max-w-xl mx-auto mb-8 animate-fade-in-delay leading-relaxed">
          We design, develop, and deploy bespoke AI systems, predictive solutions, and automation workflows aligned to your business, data, and goals.
        </p>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground mb-8 animate-fade-in-delay">
          <span className="flex items-center gap-1.5"><Check size={14} className="text-primary shrink-0" /> Reduce manual tasks</span>
          <span className="flex items-center gap-1.5"><Check size={14} className="text-primary shrink-0" /> Improve response time</span>
          <span className="flex items-center gap-1.5"><Check size={14} className="text-primary shrink-0" /> Operational visibility</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-delay">
          <Button onClick={scrollToContact} size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
            Free AI Audit
          </Button>
          <Button onClick={scrollToServices} variant="outline" size="lg" className="border-border hover:bg-secondary rounded-md">
            View Services
          </Button>
        </div>

        <div className="mt-10 pt-6 border-t border-border/50 animate-fade-in-delay">
          <a href="tel:+971556508717" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
            <Phone size={16} />
            +971 55 650 8717
          </a>
        </div>
      </div>
    </section>
  )
}

// Industries Section
function IndustriesSection() {
  const industries = [
    "Real estate", "Logistics", "Finance", "HR", "E-commerce", "Healthcare",
    "Facilities", "Professional services", "Trading", "Manufacturing",
    "Construction", "Retail", "Hospitality", "Education", "Insurance",
    "Legal", "Travel", "Telecom", "Automotive", "Energy", "SaaS", "Distribution"
  ]

  return (
    <section className="py-20 overflow-hidden border-t border-border/50">
      <ScrollReveal>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <p className="text-center text-sm text-muted-foreground uppercase tracking-[0.2em] font-medium">
            Designed for operations-driven teams across multiple industries
          </p>
        </div>
      </ScrollReveal>
      
      <div className="relative overflow-hidden ticker-wrap">
        <div className="flex animate-ticker whitespace-nowrap py-2">
          {[...industries, ...industries].map((industry, i) => (
            <span key={i} className="inline-flex items-center mx-6 text-muted-foreground hover:text-primary transition-colors duration-300 cursor-default font-medium">
              <span className="w-2 h-2 rounded-full bg-primary/60 mr-3 animate-pulse shrink-0" style={{ animationDelay: `${i * 0.1}s` }} />
              {industry}
            </span>
          ))}
        </div>
      </div>

      <ScrollReveal delay={200}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <p className="text-center text-xs text-muted-foreground tracking-wide">
            Global delivery · Secure deployments available · Consulting-led approach
          </p>
        </div>
      </ScrollReveal>
    </section>
  )
}

// Engagement Model Section
function EngagementModelSection() {
  const models = [
    {
      title: "Working style",
      description: "Consulting-led, custom-designed solutions aligned to your workflows and tools."
    },
    {
      title: "Deployment options",
      description: "Secure cloud, on-premise, or private environments based on your requirements."
    },
    {
      title: "Delivery scope",
      description: "End-to-end implementation with continuous optimization after go-live."
    }
  ]

  return (
    <section id="process" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="section-heading text-2xl sm:text-3xl font-semibold mb-4">Engagement model</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm">
              How we structure delivery so execution stays clear, secure, and outcome-focused.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {models.map((model, i) => (
            <ScrollReveal key={i} delay={i * 100}>
              <SpotlightCard className="h-full">
                <div className="p-6 rounded-lg bg-card border border-border card-lift h-full">
                  <h3 className="font-semibold text-base mb-2">{model.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{model.description}</p>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// Services Section
function ServicesSection() {
  const services = [
    {
      icon: Sparkles,
      title: "Custom AI Systems",
      description: "Tailored to your exact use case, data, and operational workflow - including intelligent agents that handle tasks, route requests, update records, and keep processes running automatically."
    },
    {
      icon: TrendingUp,
      title: "Predictive Intelligence",
      description: "Forecast demand, detect risk, optimize decisions, and provide real-time visibility across your operations."
    },
    {
      icon: Zap,
      title: "Business Automation",
      description: "Multi-step workflows executed across tools and teams through reliable, scalable systems that reduce manual effort, accelerate execution, and ensure consistent follow-ups."
    },
    {
      icon: Shield,
      title: "Consulting & System Design",
      description: "Workflow analysis, opportunity identification, and solution architecture aligned to your business goals and existing technology."
    }
  ]

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="section-heading text-2xl sm:text-3xl font-semibold mb-4">What we deliver</h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <SpotlightCard className="h-full">
                <div className="p-6 rounded-lg bg-card border border-border card-lift h-full group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-base mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// Process Section
function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Discover",
      description: "Define objectives, map workflows, and identify the highest-impact opportunity."
    },
    {
      number: "02",
      title: "Develop",
      description: "Create and validate the AI system and automation logic for your environment."
    },
    {
      number: "03",
      title: "Integrate",
      description: "Deploy into your existing tools, monitor outcomes, and continuously improve performance."
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/50">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">Simple 3-step implementation</h2>
            <p className="text-muted-foreground text-sm">A clear execution path from discovery to integration.</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <ScrollReveal key={i} delay={i * 150} direction="up">
              <div className="relative group">
                <div className="relative z-10 inline-block bg-background px-2 -mx-2">
                  <div className="text-5xl font-semibold text-primary/25 mb-4 tabular-nums">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTASection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/[0.03] pointer-events-none" />
      
      <div className="max-w-2xl mx-auto text-center relative">
        <ScrollReveal>
          <h2 className="section-heading text-2xl sm:text-3xl font-semibold mb-3">Start with one workflow</h2>
          <p className="text-muted-foreground mb-2">Tell us where time is being lost.</p>
          <p className="text-sm text-muted-foreground mb-8">Receive a practical AI and automation plan aligned to your priorities.</p>
          
          <Button onClick={scrollToContact} size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md">
            Free AI Audit
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}

// FAQ Section
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: "Do we need to change our existing tools?",
      answer: "No. Solutions integrate with your current systems and workflows."
    },
    {
      question: "Is this secure?",
      answer: "Yes. Secure deployment practices with private environment options where required."
    },
    {
      question: "How long does implementation take?",
      answer: "Most initial systems are delivered within a few weeks and then refined based on real usage."
    },
    {
      question: "Is this only for large companies?",
      answer: "No. Designed for SMEs and mid-sized teams that want to scale without increasing manual workload."
    }
  ]

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/50">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <h2 className="section-heading text-2xl sm:text-3xl font-semibold mb-10 text-center inline-block">FAQ</h2>
        </ScrollReveal>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 50}>
              <div className="border border-border rounded-lg overflow-hidden bg-card hover:border-border/80 transition-colors">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/30 transition-colors"
                >
                  <span className="font-medium pr-4 text-sm">{faq.question}</span>
                  <span className={`shrink-0 transition-transform duration-200 ${openIndex === i ? 'rotate-180' : ''}`}>
                    <ChevronDown size={18} className="text-muted-foreground" />
                  </span>
                </button>
                <div 
                  className={`grid transition-all duration-200 ease-out ${openIndex === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 pt-0 text-sm text-muted-foreground">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    website: "",
    message: ""
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/50">
      <div className="max-w-2xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-10">
            <h2 className="section-heading text-2xl sm:text-3xl font-semibold mb-4 inline-block">Inquiry form</h2>
            <p className="text-sm text-muted-foreground mt-4">Tell us what you want to improve first.</p>
            <p className="text-xs text-muted-foreground mt-1 max-w-md mx-auto">
              Share your current process and where execution slows down. We will respond with a practical assessment.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2.5">
                <Label htmlFor="fullName" className="text-sm font-medium">Full Name *</Label>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="pl-10 focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>
              </div>
              <div className="space-y-2.5">
                <Label htmlFor="email" className="text-sm font-medium">Email Address *</Label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10 focus:border-primary transition-colors"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="space-y-2.5">
                <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                <div className="relative group">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="pl-10 focus:border-primary transition-colors"
                    placeholder="+971 55 650 8717"
                  />
                </div>
              </div>
              <div className="space-y-2.5">
                <Label htmlFor="company" className="text-sm font-medium">Company Name *</Label>
                <div className="relative group">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    id="company"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="pl-10 focus:border-primary transition-colors"
                    placeholder="Acme Inc."
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="website" className="text-sm font-medium">Company Website (optional)</Label>
              <div className="relative group">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  className="pl-10 focus:border-primary transition-colors"
                  placeholder="https://company.com"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="message" className="text-sm font-medium">What process do you want to improve or automate? *</Label>
              <Textarea
                id="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="focus:border-primary transition-colors"
                placeholder="Describe your current process and the challenges you're facing..."
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-md"
              size="lg"
            >
              {submitted ? (
                <>
                  <Check className="mr-2 w-4 h-4" />
                  Inquiry Sent
                </>
              ) : (
                <>
                  Send Inquiry
                  <ArrowRight className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          </form>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="mt-8 pt-6 border-t border-border/50 text-center">
            <p className="text-sm text-muted-foreground mb-2">Prefer to call?</p>
            <a href="tel:+971556508717" className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors font-medium group">
              <Phone size={16} className="group-hover:animate-bounce" />
              +971 55 650 8717
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <Image 
                  src="/images/design-mode/credantium-logo.png" 
                  alt="Credantium" 
                  width={32} 
                  height={32} 
                  className="h-8 w-auto"
                />
                <span className="font-semibold text-lg tracking-wide">Credantium</span>
              </div>
              <p className="text-sm text-muted-foreground">Intelligent systems that run your operations.</p>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <a href="mailto:info@credantium.com" className="text-muted-foreground hover:text-foreground transition-colors">
                info@credantium.com
              </a>
              <a href="tel:+971556508717" className="text-muted-foreground hover:text-foreground transition-colors">
                +971 55 650 8717
              </a>
            </div>
          </div>
        </ScrollReveal>
        
        <ScrollReveal delay={100}>
          <div className="mt-6 pt-6 border-t border-border text-center text-xs text-muted-foreground">
            <p>&copy; {currentYear} Credantium. All rights reserved.</p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}

// Main Page
export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <GradientBackground />
      <Navigation />
      <HeroSection />
      <IndustriesSection />
      <EngagementModelSection />
      <ServicesSection />
      <ProcessSection />
      <CTASection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
