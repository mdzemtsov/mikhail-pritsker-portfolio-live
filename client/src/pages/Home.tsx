/* Swiss Modernism meets Financial Editorial
 * Design: Asymmetric grid, monochromatic with emerald accents, oversized metrics
 * Typography: IBM Plex Serif (display), Inter (body), IBM Plex Mono (data)
 * Layout: Broken grid with 60/40 and 70/30 splits, editorial sophistication
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Linkedin, Phone, MapPin, Download, ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Key Metrics */}
      <MetricsSection />
      
      {/* About / Executive Summary */}
      <AboutSection />
      
      {/* Core Competencies */}
      <CompetenciesSection />
      
      {/* Professional Experience */}
      <ExperienceSection />
      
      {/* Education & Certifications */}
      <EducationSection />
      
      {/* Leadership Philosophy */}
      <PhilosophySection />
      
      {/* Contact / CTA */}
      <ContactSection />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 50);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-background/95 backdrop-blur-sm border-b border-border' : 'bg-transparent'
    }`}>
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-24">
          <div className={`font-display text-2xl font-bold transition-colors duration-300 ${
            scrolled ? 'text-charcoal' : 'text-white'
          }`}>
            Mikhail Pritsker
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className={`text-base font-medium transition-colors ${scrolled ? 'text-charcoal/80 hover:text-emerald' : 'text-white/90 hover:text-emerald-300'}`}>About</a>
            <a href="#experience" className={`text-base font-medium transition-colors ${scrolled ? 'text-charcoal/80 hover:text-emerald' : 'text-white/90 hover:text-emerald-300'}`}>Experience</a>
            <a href="#competencies" className={`text-base font-medium transition-colors ${scrolled ? 'text-charcoal/80 hover:text-emerald' : 'text-white/90 hover:text-emerald-300'}`}>Expertise</a>
            <a href="#contact" className={`text-base font-medium transition-colors ${scrolled ? 'text-charcoal/80 hover:text-emerald' : 'text-white/90 hover:text-emerald-300'}`}>Contact</a>
          </div>
          <a href="#contact">
            <Button variant="default" size="default" className="bg-primary hover:bg-primary/90">
              Get in Touch
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/svN6mnAhoghJ.webp" 
          alt="Luxury real estate architecture"
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        {/* charcoal -> slate overlay (rgba of the design tokens) */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(100deg, rgba(24,27,35,0.88) 0%, rgba(24,27,35,0.74) 45%, rgba(24,27,35,0.30) 100%)",
          }}
        />
      </div>
      
      {/* Abstract geometric overlay */}
      <div className="absolute inset-0 z-20 opacity-30">
        <img 
          src="/images/hero-abstract.webp" 
          alt=""
          decoding="async"
          className="w-full h-full object-cover mix-blend-overlay"
        />
      </div>
      
      {/* Content */}
      <div className="container relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Main content - 7 columns */}
          <div className="lg:col-span-7 space-y-8 animate-fade-up">
            <div className="space-y-4">
              <div className="inline-block">
                <div className="font-mono text-sm text-emerald-400 tracking-wider uppercase mb-2">
                  Vice President - Asset Management
                </div>
                <div className="h-0.5 w-24 bg-emerald-400" />
              </div>
              
              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95]">
                Mikhail<br />Pritsker
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 max-w-2xl leading-relaxed">
                Real Estate Investment & Asset Management Executive with <span className="text-emerald-400 font-semibold">25+ years</span> of experience and <span className="text-emerald-400 font-semibold">$1B+</span> in transactions. Specializing in NOI optimization, portfolio strategy, investor reporting, and governance—with a strong focus on AI-assisted underwriting and predictive asset management.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <a href="#contact">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  Schedule Consultation
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
              <a href="https://www.linkedin.com/in/mikhailpritsker" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  View LinkedIn Profile
                  <Linkedin className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
            
            {/* Quick contact info */}
            <div className="flex flex-wrap gap-6 pt-4 text-gray-300">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span className="text-sm">Parkland, Florida</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-400" />
                <span className="text-sm">+1 786 828 9533</span>
              </div>
            </div>
          </div>
          
          {/* Right: Key highlights - 5 columns */}
          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6 space-y-4">
              <h3 className="font-display text-lg text-white">Key Qualifications</h3>
              <div className="space-y-3 text-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2" />
                  <p className="text-sm">MBA from University of Chicago Booth School of Business</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2" />
                  <p className="text-sm">CCIM Certified Commercial Investment Member</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2" />
                  <p className="text-sm">Proven track record scaling funds and optimizing NOI</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2" />
                  <p className="text-sm">Hands-on with AI & automation for underwriting and reporting</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-emerald-400 rounded-full" />
        </div>
      </div>
    </section>
  );
}

function MetricsSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Subtle grid pattern background */}
      <div className="absolute inset-0 opacity-30">
        <img src="/images/portfolio-pattern.webp" alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
      </div>
      
      <div className="container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          <MetricCard number="25+" label="Years Experience" />
          <MetricCard number="$1B+" label="Total Transactions" />
          <MetricCard number="$250M+" label="Portfolio Managed" />
          <MetricCard number="30%+" label="LP Retention Increase" />
        </div>
      </div>
    </section>
  );
}

function MetricCard({ number, label }: { number: string; label: string }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <div ref={ref} className={`text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="font-display text-5xl md:text-6xl font-bold text-emerald mb-3">
        {number}
      </div>
      <div className="font-mono text-sm text-slate uppercase tracking-wider">
        {label}
      </div>
      <div className="mt-3 mx-auto w-12 h-0.5 bg-emerald" />
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-cloud">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Image - 5 columns */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="aspect-[4/5] relative overflow-hidden rounded-sm">
                <img 
                  src="/images/EmGwkEvEdr8I.webp" 
                  alt="Professional office environment"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative emerald accent */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-emerald rounded-sm -z-10" />
            </div>
          </div>
          
          {/* Right: Content - 7 columns */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="font-mono text-sm text-emerald uppercase tracking-wider mb-3">
                Executive Profile
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">
                Execution, Stewardship, and Clarity
              </h2>
            </div>
            
            <div className="space-y-4 text-slate leading-relaxed">
              <p className="text-lg">
                My professional orientation is deeply rooted in execution and stewardship. I am known for translating investment theses into operational reality—driving NOI optimization, stabilizing assets, managing downside risk, and ensuring that reporting, governance, and capital discipline remain as strong as underwriting assumptions.
              </p>
              
              <p>
                A defining feature of my approach is clarity. I have built reporting frameworks and governance structures that reduce surprises, accelerate decision-making, and strengthen trust between operators, investors, and capital partners. My leadership has directly contributed to increased LP satisfaction, retention, and repeat capital commitments by replacing reactive reporting with forward-looking, decision-oriented insight.
              </p>
              
              <p>
                In recent years, I have focused on AI-assisted asset management and digital transformation, applying technology not as a replacement for judgment, but as a force multiplier for experienced professionals. I have implemented AI-supported underwriting, stress-testing, variance monitoring, and investor reporting workflows—improving transparency, accuracy, and downside protection while maintaining strict human oversight and governance.
              </p>
              
              <p>
                I combine analytical rigor with strategic intuition, comfortable operating in ambiguity, particularly in complex, long-cycle investments where market dynamics, human behavior, and capital constraints intersect. I value disciplined thinking, ethical decision-making, and long-term relationships over short-term optimization.
              </p>
            </div>
            
            <div className="pt-6">
              <h3 className="font-display text-xl font-bold text-charcoal mb-4">
                Core Professional Strengths
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AchievementItem text="Asset & Portfolio Leadership at Scale ($250M+ multifamily, 15,000+ hectares)" />
                <AchievementItem text="NOI Optimization & Financial Discipline through diagnostic intervention" />
                <AchievementItem text="Investor Relations & Institutional-Grade Reporting (30%+ LP retention increase)" />
                <AchievementItem text="Capital Strategy, Governance & Risk Management (capital-owner mindset)" />
                <AchievementItem text="AI, Analytics & Modern Asset Management (decision-augmentation approach)" />
                <AchievementItem text="Development & Complex Project Leadership ($1B+ cross-border initiatives)" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AchievementItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-1.5 h-1.5 rounded-full bg-emerald mt-2 flex-shrink-0" />
      <p className="text-sm text-slate">{text}</p>
    </div>
  );
}

function CompetenciesSection() {
  return (
    <section id="competencies" className="py-24 bg-white relative">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-sm text-emerald uppercase tracking-wider mb-3">
            Core Competencies
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">
            Expertise at the Intersection of Capital, Operations, and Technology
          </h2>
          <p className="text-lg text-slate mt-6 leading-relaxed">
            I operate at the intersection of capital, operations, and trust. My career reflects a rare blend of hands-on asset management, strategic portfolio oversight, capital stewardship, and institutional-grade investor communication—a combination that few professionals genuinely possess at scale.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CompetencyCard
            title="Asset & Portfolio Leadership"
            description="Diagnostic and intervention-driven approach to managing large, complex portfolios including $250M+ multifamily, mixed-use, and 15,000+ hectare land portfolios across multiple market cycles."
            items={[
              "Asset & Portfolio Management",
              "NOI Optimization & Variance Analysis",
              "Lease Compliance & Stabilization",
              "Market Analysis & Strategy"
            ]}
          />
          <CompetencyCard
            title="Investment & Risk"
            description="Capital-owner mindset with downside-focused underwriting, real-world execution risk awareness, and governance frameworks aligned with institutional oversight standards."
            items={[
              "Underwriting & AI-based Stress Testing",
              "Risk Management & Governance",
              "Private Equity / REIT Structures",
              "CapEx Oversight"
            ]}
          />
          <CompetencyCard
            title="Capital & Investors"
            description="Institutional-grade investor communication with proven ability to improve LP satisfaction and retention by 30%+ through transparency, consistency, and credibility."
            items={[
              "Investor Relations & Reporting",
              "Capital Planning & Deployment",
              "Governance / IC-facing",
              "LP Communications"
            ]}
          />
        </div>
        
        {/* Technology & Tools */}
        <div className="mt-16 pt-16 border-t border-border">
          <h3 className="font-display text-2xl font-bold text-charcoal mb-4">
            Technology & Analytics Expertise
          </h3>
          <p className="text-slate mb-8 leading-relaxed">
            Hands-on with modern analytical tools and AI-assisted decision-making. I position AI correctly as a decision-augmentation tool, not a replacement for judgment—a perspective that is balanced, credible, and trusted by sophisticated investors.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <TechBadge name="Yardi" />
            <TechBadge name="RealPage" />
            <TechBadge name="CoStar" />
            <TechBadge name="Argus" />
            <TechBadge name="Advanced Excel" />
            <TechBadge name="Financial Modeling" />
            <TechBadge name="BI Dashboards" />
            <TechBadge name="AI Underwriting" />
          </div>
        </div>
        
        {/* Cross-Border & Development */}
        <div className="mt-16 pt-16 border-t border-border">
          <h3 className="font-display text-2xl font-bold text-charcoal mb-4">
            Development & Cross-Border Expertise
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-display font-bold text-charcoal mb-3">Complex Development Leadership</h4>
              <ul className="space-y-2 text-slate text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-emerald mt-1">•</span>
                  <span>$1B+ Caribbean private-island development with branded residences</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald mt-1">•</span>
                  <span>1,250+ unit mixed-use pipelines in Miami/WPB</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald mt-1">•</span>
                  <span>Entitlement, zoning, feasibility & master-planning</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold text-charcoal mb-3">Multicultural & International Execution</h4>
              <ul className="space-y-2 text-slate text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-emerald mt-1">•</span>
                  <span>Fluent in English & Russian; working Spanish</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald mt-1">•</span>
                  <span>Experience across US, Europe, Russia/CIS, Caribbean, Asia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald mt-1">•</span>
                  <span>Negotiation with global investors, governments & regulators</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompetencyCard({ title, description, items }: { title: string; description?: string; items: string[] }) {
  return (
    <Card className="p-6 border-border hover:border-emerald transition-all duration-300 hover:shadow-lg">
      <h3 className="font-display text-xl font-bold text-charcoal mb-3">
        {title}
      </h3>
      {description && (
        <p className="text-xs text-slate mb-4 leading-relaxed">
          {description}
        </p>
      )}
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2">
            <div className="w-1 h-1 rounded-full bg-emerald mt-2 flex-shrink-0" />
            <span className="text-sm text-slate">{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function TechBadge({ name }: { name: string }) {
  return (
    <div className="px-4 py-2 bg-cloud border border-border rounded-sm text-center">
      <span className="font-mono text-xs text-slate">{name}</span>
    </div>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-cloud">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-sm text-emerald uppercase tracking-wider mb-3">
            Professional Experience
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">
            Proven Track Record of Value Creation
          </h2>
        </div>
        
        <div className="space-y-12">
          <ExperienceCard
            company="Tempo Family of Funds & Syndications"
            role="Director, Asset Management"
            period="2023 - July 2025"
            location="Florida, USA"
            description="Oversaw $250M+ multifamily and mixed-use portfolio in lease-up and stabilization phases, driving NOI growth, occupancy, and marketing alignment with investment objectives."
            achievements={[
              "Delivered quarterly/ad hoc investor reports and validated monthly cash flow distributions to LPs, improving transparency and boosting retention by 30%+",
              "Built and managed variance, forecasting, and cash-flow dashboards, reducing financial surprises and improving planning accuracy",
              "Designed and controlled CapEx programs across multiple assets; completed on time and on budget while increasing long-term asset value",
              "Leveraged Yardi, CoStar, and BI tools to deliver investor dashboards and variance analysis, reducing manual reporting requests by 50%",
              "Partnered with executive leadership to shape capital allocation strategy, aligning portfolio decisions with long-term fund objectives"
            ]}
            image="/images/8dIQHTOPbFhi.webp"
          />
          
          <ExperienceCard
            company="Wainbridge Capital"
            role="Director of Development"
            period="2021 - 2023"
            location="Miami, FL"
            description="Directed master planning, negotiations, and partnerships for a $1B+ Caribbean private-island development with branded residences and sustainable infrastructure."
            achievements={[
              "Led financial modeling, market analysis, and risk assessment, ensuring investment viability and alignment with strategic goals",
              "Advanced Miami/WPB mixed-use pipeline (1,250+ units) through concept design, zoning approvals, and feasibility studies",
              "Produced executive-level investor presentations and due diligence frameworks, strengthening capital partner confidence"
            ]}
            image="/images/CnstVNSDAZ7l.webp"
          />
          
          <ExperienceCard
            company="City Asset Management LLC"
            role="Director of Asset Management"
            period="2011 - 2018"
            location="International"
            description="Directed asset management of 15,000+ hectares of land portfolio, overseeing acquisitions, rezoning, entitlements, utilities, and monetization strategies."
            achievements={[
              "Established financial controls, variance reporting, and capital planning processes across a multi-phase, multi-billion-dollar portfolio",
              "Implemented risk protocols and governance frameworks that ensured compliance with financial and governmental regulations",
              "Managed investor relations, reporting, and presentations to stakeholders, enhancing transparency and credibility",
              "Led cross-functional teams of consultants and junior analysts, mentoring staff and streamlining entitlement processes"
            ]}
            image="/images/kbH4d5viRfHv.webp"
          />
          
          <ExperienceCard
            company="Cushman & Wakefield"
            role="Director of Business Development"
            period="2006 - 2009"
            location="Chicago, IL"
            description="Executed $100M+ in real estate transactions across land, commercial, and mixed-use assets for clients in energy, banking, and FMCG."
            achievements={[
              "Expanded a land portfolio from 15,000 → 30,000 hectares, driving value through zoning, entitlements, and land-use optimization",
              "Secured and managed high-profile global clients, including Microsoft, Beeline, and major financial institutions"
            ]}
            image="/images/vKFroWk9a7wy.webp"
          />
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ 
  company, 
  role, 
  period, 
  location, 
  description, 
  achievements,
  image 
}: { 
  company: string; 
  role: string; 
  period: string; 
  location: string; 
  description: string; 
  achievements: string[];
  image: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Image - 4 columns */}
      <div className="lg:col-span-4">
        <div className="aspect-[4/3] relative overflow-hidden rounded-sm">
          <img 
            src={image} 
            alt={company}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      {/* Right: Content - 8 columns */}
      <div className="lg:col-span-8 space-y-4">
        <div>
          <h3 className="font-display text-2xl font-bold text-charcoal mb-1">
            {role}
          </h3>
          <div className="flex flex-wrap items-center gap-3 text-slate">
            <span className="font-semibold">{company}</span>
            <span className="text-emerald">•</span>
            <span className="font-mono text-sm">{period}</span>
            <span className="text-emerald">•</span>
            <span className="text-sm">{location}</span>
          </div>
        </div>
        
        <p className="text-slate leading-relaxed">
          {description}
        </p>
        
        <div className="space-y-2">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald mt-2 flex-shrink-0" />
              <p className="text-sm text-slate">{achievement}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EducationSection() {
  return (
    <section id="education" className="py-24 bg-white">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <div className="font-mono text-sm text-emerald uppercase tracking-wider mb-3">
            Education & Certifications
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">
            Academic Excellence & Professional Credentials
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <EducationCard
            degree="MBA"
            institution="University of Chicago Booth School of Business"
            year="2020"
            description="Graduated from one of the world's top business schools, specializing in real estate finance and investment management."
          />
          <EducationCard
            degree="CCIM"
            institution="Certified Commercial Investment Member"
            year="Certified"
            description="Recognized specialist designation in commercial and investment real estate, demonstrating expertise in financial and market analysis."
          />
          <EducationCard
            degree="B.A. Marketing"
            institution="Moscow State Technical University"
            year=""
            description="Foundation in business strategy, market analysis, and commercial operations."
          />
          <EducationCard
            degree="Languages"
            institution="Multilingual Professional"
            year=""
            description="English (fluent), Russian (native), Spanish (elementary) - enabling cross-border deal execution and international stakeholder management."
          />
        </div>
      </div>
    </section>
  );
}

function EducationCard({ degree, institution, year, description }: { degree: string; institution: string; year: string; description: string }) {
  return (
    <Card className="p-6 border-border hover:border-emerald transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-display text-xl font-bold text-charcoal">
          {degree}
        </h3>
        {year && (
          <span className="font-mono text-xs text-emerald bg-emerald/10 px-3 py-1 rounded-sm">
            {year}
          </span>
        )}
      </div>
      <p className="text-slate font-semibold mb-3">
        {institution}
      </p>
      <p className="text-sm text-slate leading-relaxed">
        {description}
      </p>
    </Card>
  );
}

function PhilosophySection() {
  return (
    <section className="py-24 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Content - 7 columns */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="font-mono text-sm text-emerald uppercase tracking-wider mb-3">
                Leadership Philosophy
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">
                Intellectually Curious, Disciplined, and Human-Centered
              </h2>
            </div>
            
            <div className="space-y-4 text-slate leading-relaxed">
              <p className="text-lg">
                On a personal level, I am intellectually curious, reflective, and candid. I am energized by meaningful responsibility, complex systems, and environments where trust and accountability matter. I am known for asking hard questions early—believing that well-framed questions prevent expensive mistakes later.
              </p>
              
              <p>
                While demanding of myself and the standards around me, I lead with respect, mentorship, and a belief that strong teams outperform individual brilliance. I operate at the intersection of real estate, capital, and technology, focused on building resilient portfolios, transparent investor relationships, and asset management systems designed for the next market cycle.
              </p>
              
              <p>
                My professional foundation rests on three pillars: analytical rigor, strategic intuition, and ethical stewardship. I believe that clear communication, forward-thinking governance, and human-centered leadership create the conditions for sustainable value creation.
              </p>
            </div>
          </div>
          
          {/* Right: Key principles - 5 columns */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="p-6 border-border hover:border-emerald transition-all duration-300">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">Core Principles</h3>
              <div className="space-y-3 text-slate">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald mt-2 flex-shrink-0" />
                  <p className="text-sm">Disciplined thinking over short-term optimization</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald mt-2 flex-shrink-0" />
                  <p className="text-sm">Ethical decision-making and long-term relationships</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald mt-2 flex-shrink-0" />
                  <p className="text-sm">Clarity and transparency in all communications</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald mt-2 flex-shrink-0" />
                  <p className="text-sm">Technology as a force multiplier, not a replacement</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald mt-2 flex-shrink-0" />
                  <p className="text-sm">Strong teams outperform individual brilliance</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 border-border hover:border-emerald transition-all duration-300">
              <h3 className="font-display text-lg font-bold text-charcoal mb-4">Leadership Style</h3>
              <div className="space-y-2 text-slate text-sm">
                <p><span className="font-semibold">Strategic but grounded</span> — sees the big picture while understanding operational detail</p>
                <p><span className="font-semibold">Calm under pressure</span> — particularly effective during underperformance or transition</p>
                <p><span className="font-semibold">High-trust communicator</span> — credible with boards, investors, and senior partners</p>
                <p><span className="font-semibold">Mentor-oriented</span> — actively develops analysts and junior team members</p>
                <p><span className="font-semibold">Ethics- and governance-driven</span> — long-term reputation over short-term wins</p>
              </div>
              <p className="text-xs text-slate italic mt-4 pt-4 border-t border-border">
                Not a headline executive — the executive boards rely on when things must work.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <img src="/images/achievement-bg.webp" alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div>
            <div className="font-mono text-sm text-emerald-400 uppercase tracking-wider mb-3">
              Let's Connect
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to Discuss Your Next Investment Opportunity?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              I'm available for VP-level positions in asset management, portfolio strategy, and real estate investment leadership.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            <ContactCard
              icon={<Phone className="h-6 w-6" />}
              label="Phone"
              value="+1 786 828 9533"
              href="tel:+17868289533"
            />
            <ContactCard
              icon={<Mail className="h-6 w-6" />}
              label="Email"
              value="mdpritsker@gmail.com"
              href="mailto:mdpritsker@gmail.com"
            />
            <ContactCard
              icon={<Linkedin className="h-6 w-6" />}
              label="LinkedIn"
              value="mikhailpritsker"
              href="https://www.linkedin.com/in/mikhailpritsker"
            />
          </div>
          
          <div className="pt-8">
            <a href="mailto:mdpritsker@gmail.com">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                Schedule a Consultation
                <Mail className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
      <Card className="p-6 bg-white/5 border-white/10 hover:bg-white/10 hover:border-emerald-400 transition-all duration-300 text-center">
        <div className="flex justify-center mb-3 text-emerald-400">
          {icon}
        </div>
        <div className="font-mono text-xs text-gray-400 uppercase tracking-wider mb-1">
          {label}
        </div>
        <div className="text-white font-medium">
          {value}
        </div>
      </Card>
    </a>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-charcoal border-t border-white/10">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Mikhail Pritsker. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="https://www.linkedin.com/in/mikhailpritsker" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="mailto:mdpritsker@gmail.com" className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Mail className="h-5 w-5" />
            </a>
            <a href="tel:+17868289533" className="text-gray-400 hover:text-emerald-400 transition-colors">
              <Phone className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
