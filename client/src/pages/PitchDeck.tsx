import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import AnimatedCounter from '@/components/AnimatedCounter';
import ProgressBar from '@/components/ProgressBar';
import ScrollProgress from '@/components/ScrollProgress';
import {
  Zap,
  Target,
  Globe,
  TrendingUp,
  Users,
  Award,
  BarChart3,
  ShoppingCart,
  Building2,
  Rocket,
  MapPin,
  CheckCircle2,
  Mail,
  Phone,
  Wrench,
} from 'lucide-react';

interface SectionConfig {
  id: string;
  component: React.ReactNode;
  gradient: string;
}

export default function PitchDeck() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const sections: SectionConfig[] = [
    {
      id: 'hero',
      gradient: 'from-primary/20 via-secondary/20 to-primary/20',
      component: (
        <div className="text-center py-20">
          <motion.div className="flex justify-center gap-6 mb-8">
            <div className="p-4 rounded-md bg-primary/10">
              <Zap className="w-12 h-12 text-primary" />
            </div>
            <div className="p-4 rounded-md bg-secondary/10">
              <Target className="w-12 h-12 text-secondary" />
            </div>
            <div className="p-4 rounded-md bg-accent/10">
              <Globe className="w-12 h-12 text-accent" />
            </div>
          </motion.div>
          
          <h1 className="text-6xl md:text-7xl font-bold font-heading mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            3Tier Fitness India
          </h1>
          
          <p className="text-2xl md:text-3xl font-semibold text-muted-foreground mb-4">
            Powering the Future of Fitness in India
          </p>
          
          <div className="text-lg text-muted-foreground mb-8">
            <p className="mb-2">Presented by: <span className="font-semibold text-foreground">Balaji Ramachandan</span>, Director</p>
            <p className="text-sm">Investment Proposal | 2025 Expansion Strategy</p>
          </div>
        </div>
      ),
    },
    {
      id: 'market',
      gradient: 'from-blue-600/10 to-indigo-600/10',
      component: (
        <div className="py-20">
          <h2 className="text-5xl font-bold font-heading text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            India's Fitness Revolution
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <p className="text-xl leading-relaxed mb-8">
                India stands at the tipping point of a fitness revolution — a young, health-conscious population fueling exponential growth in wellness, gyms, and home fitness equipment.
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-bold text-primary">
                    <AnimatedCounter end={1.4} decimals={1} suffix="B" />
                  </div>
                  <p className="text-muted-foreground">Population driving demand</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-bold text-secondary">
                    <AnimatedCounter end={20} suffix="%" />
                  </div>
                  <p className="text-muted-foreground">Annual growth rate (CAGR)</p>
                </div>
              </div>
            </div>
            
            <Card className="p-8 border-2">
              <h3 className="text-2xl font-bold font-heading mb-6">Growth Drivers</h3>
              <div className="space-y-4">
                <ProgressBar percentage={85} label="Rising Health Awareness" />
                <ProgressBar percentage={70} label="Income Growth" color="bg-secondary" />
                <ProgressBar percentage={65} label="Tier 2 & 3 City Penetration" color="bg-accent" />
              </div>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: 'foundation',
      gradient: 'from-gray-600/10 via-blue-600/10 to-indigo-600/10',
      component: (
        <div className="py-20 text-center">
          <h2 className="text-5xl font-bold font-heading mb-12">Our Foundation & Legacy</h2>
          
          <div className="max-w-4xl mx-auto mb-12">
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-2">
              <blockquote className="text-2xl italic font-medium mb-4">
                "Our success is built on trust, loyalty, and delivering world-class service."
              </blockquote>
              <p className="text-muted-foreground">— Balaji Ramachandan, Director</p>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold font-heading mb-1">PRECOR Experience</h3>
                <p className="text-sm text-muted-foreground">Years of expertise with USA's leading fitness brand</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold font-heading mb-1">2016 Founding</h3>
                <p className="text-sm text-muted-foreground">Launched operations with a vision for excellence</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="text-lg font-semibold font-heading mb-1">Pvt Ltd Expansion</h3>
                <p className="text-sm text-muted-foreground">Scaled to become a trusted market leader</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'ecosystem',
      gradient: 'from-indigo-600/10 to-blue-600/10',
      component: (
        <div className="py-20">
          <h2 className="text-5xl font-bold font-heading text-center mb-6">
            Integrated Fitness Ecosystem
          </h2>
          <p className="text-xl text-center text-muted-foreground mb-12">
            Showroom + Franchise + Fitness Center + Digital Marketplace
          </p>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: ShoppingCart, title: 'Commercial Sales', desc: 'Premium equipment for gyms' },
              { icon: Users, title: 'Memberships', desc: 'Fitness center access' },
              { icon: Wrench, title: 'After-Sales', desc: 'Service & maintenance' },
              { icon: Globe, title: 'Digital Marketplace', desc: 'Amazon & Flipkart' },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 hover-elevate active-elevate-2 cursor-pointer border-2">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-3 rounded-md bg-primary/10">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold font-heading">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'strategy',
      gradient: 'from-orange-600/10 via-red-600/10 to-orange-600/10',
      component: (
        <div className="py-20">
          <h2 className="text-5xl font-bold font-heading text-center mb-12">Multi-Channel Growth Strategy</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover-elevate active-elevate-2 cursor-pointer border-2">
              <Building2 className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-2xl font-bold font-heading mb-3">Mega Experience Center</h3>
              <p className="text-muted-foreground mb-4">6,000 sq ft flagship showroom with immersive product displays</p>
              <div className="text-4xl font-bold text-primary">6K</div>
              <p className="text-sm text-muted-foreground">sq ft</p>
            </Card>
            
            <Card className="p-8 hover-elevate active-elevate-2 cursor-pointer border-2">
              <MapPin className="w-12 h-12 text-secondary mb-4" />
              <h3 className="text-2xl font-bold font-heading mb-3">Franchise Network</h3>
              <p className="text-muted-foreground mb-4">Community-driven expansion across multiple cities</p>
              <div className="text-4xl font-bold text-secondary">
                <AnimatedCounter end={15} suffix="+" />
              </div>
              <p className="text-sm text-muted-foreground">Target locations</p>
            </Card>
            
            <Card className="p-8 hover-elevate active-elevate-2 cursor-pointer border-2">
              <Globe className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-2xl font-bold font-heading mb-3">Digital Marketplace</h3>
              <p className="text-muted-foreground mb-4">Amazon, Flipkart, and direct e-commerce expansion</p>
              <div className="text-4xl font-bold text-accent">
                <AnimatedCounter end={3} suffix="X" decimals={1} />
              </div>
              <p className="text-sm text-muted-foreground">Growth potential</p>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: 'traction',
      gradient: 'from-blue-600/10 to-indigo-600/10',
      component: (
        <div className="py-20">
          <h2 className="text-5xl font-bold font-heading text-center mb-12">Proven Growth, Ready to Scale</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, value: '2.5X', label: 'Revenue Growth' },
              { icon: Users, value: '95%', label: 'Customer Retention' },
              { icon: Award, value: '30+', label: 'Strategic Alliances' },
              { icon: BarChart3, value: '15%', label: 'Market Share (Premium)' },
            ].map((kpi, idx) => (
              <Card key={idx} className="p-6 hover-elevate active-elevate-2 cursor-pointer border-2">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="p-3 rounded-md bg-primary/10">
                    <kpi.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-4xl font-bold font-heading bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {kpi.value}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">
                    {kpi.label}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'financials',
      gradient: 'from-indigo-600/10 via-purple-600/10 to-blue-600/10',
      component: (
        <div className="py-20">
          <h2 className="text-5xl font-bold font-heading text-center mb-12">Financial Forecast</h2>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <Card className="p-8 border-2">
              <h3 className="text-2xl font-bold font-heading mb-6">Revenue Projection</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Year 1</span>
                    <span className="text-xl font-bold text-primary">₹8 Cr</span>
                  </div>
                  <ProgressBar percentage={30} showPercentage={false} />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Year 2</span>
                    <span className="text-xl font-bold text-secondary">₹18 Cr</span>
                  </div>
                  <ProgressBar percentage={60} showPercentage={false} color="bg-secondary" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Year 3</span>
                    <span className="text-xl font-bold text-accent">₹30 Cr</span>
                  </div>
                  <ProgressBar percentage={100} showPercentage={false} color="bg-accent" />
                </div>
              </div>
            </Card>
            
            <Card className="p-8 border-2">
              <h3 className="text-2xl font-bold font-heading mb-6">Profitability</h3>
              <div className="flex flex-col items-center justify-center h-full">
                <div className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  <AnimatedCounter end={35} suffix="%" />
                </div>
                <p className="text-xl text-muted-foreground mb-6">Net Margin Target</p>
                <div className="w-full space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Break-even</span>
                    <span className="font-semibold">Year 2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">ROI Timeline</span>
                    <span className="font-semibold">2-3 Years</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: 'investment',
      gradient: 'from-orange-600/10 via-amber-600/10 to-orange-600/10',
      component: (
        <div className="py-20">
          <h2 className="text-5xl font-bold font-heading text-center mb-6">Funding the Next Phase</h2>
          <p className="text-2xl text-center text-muted-foreground mb-12">Investment Range: ₹2-3 Crores</p>
          
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 border-2 mb-8">
              <h3 className="text-2xl font-bold font-heading mb-6">Use of Funds</h3>
              <div className="space-y-4">
                <ProgressBar percentage={40} label="Showroom Setup" />
                <ProgressBar percentage={30} label="Inventory" color="bg-secondary" />
                <ProgressBar percentage={15} label="Marketing" color="bg-accent" />
                <ProgressBar percentage={10} label="Digital Infrastructure" color="bg-primary" />
                <ProgressBar percentage={5} label="Working Capital" color="bg-secondary" />
              </div>
            </Card>
            
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 text-center border-2">
                <div className="text-3xl font-bold text-primary mb-2">₹2-3 Cr</div>
                <p className="text-sm text-muted-foreground">Investment Ask</p>
              </Card>
              <Card className="p-6 text-center border-2">
                <div className="text-3xl font-bold text-secondary mb-2">30-40%</div>
                <p className="text-sm text-muted-foreground">Projected Margin</p>
              </Card>
              <Card className="p-6 text-center border-2">
                <div className="text-3xl font-bold text-accent mb-2">2-3 Yrs</div>
                <p className="text-sm text-muted-foreground">ROI Timeline</p>
              </Card>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'roadmap',
      gradient: 'from-blue-600/10 via-indigo-600/10 to-blue-600/10',
      component: (
        <div className="py-20">
          <h2 className="text-5xl font-bold font-heading text-center mb-12">Roadmap & Risk Mitigation</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold font-heading mb-6">6-Month Roadmap</h3>
              <div className="space-y-6">
                {[
                  { icon: Building2, title: 'Q1-Q2: Setup & Launch', desc: 'Showroom setup, inventory, team hiring, grand opening' },
                  { icon: Rocket, title: 'Q3-Q4: Scale & Expand', desc: 'Marketing campaigns, franchise partnerships, sales growth' },
                  { icon: Globe, title: 'Q5-Q6: Digital & Multi-City', desc: 'E-commerce launch, expand to additional locations' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-md bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold font-heading mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold font-heading mb-6">Risk Mitigation</h3>
              <div className="space-y-4">
                {[
                  { title: 'Competition', desc: 'Differentiated by superior service, PRECOR expertise, and customer loyalty' },
                  { title: 'Economic Cycles', desc: 'Diversified revenue streams: B2B, B2C, memberships, and services' },
                  { title: 'Franchise Quality', desc: 'Rigorous training, monitoring systems, and quality control processes' },
                ].map((risk, idx) => (
                  <Card key={idx} className="p-4 hover-elevate cursor-pointer border-2">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold mb-1">{risk.title}</h4>
                        <p className="text-sm text-muted-foreground">{risk.desc}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'team',
      gradient: 'from-primary/20 via-secondary/20 to-accent/20',
      component: (
        <div className="py-20 text-center">
          <h2 className="text-5xl font-bold font-heading mb-6">Led by Expertise, Driven by Vision</h2>
          <p className="text-xl text-muted-foreground mb-12">Balaji Ramachandan — Director</p>
          
          <Card className="max-w-3xl mx-auto p-12 mb-12 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border-2">
            <h3 className="text-3xl font-bold font-heading mb-8 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Let's Transform Fitness in India Together
            </h3>
            
            <div className="grid grid-cols-3 gap-8 mb-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">₹2-3 Cr</div>
                <p className="text-sm text-muted-foreground">Investment</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary mb-2">30-40%</div>
                <p className="text-sm text-muted-foreground">Margin</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-2">2-3 Yrs</div>
                <p className="text-sm text-muted-foreground">ROI</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white"
                data-testid="button-meeting"
                onClick={() => console.log('Book a Meeting clicked')}
              >
                <Mail className="w-5 h-5 mr-2" />
                Book a Meeting
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2"
                data-testid="button-pdf"
                onClick={() => console.log('Request PDF clicked')}
              >
                Request Deck PDF
              </Button>
            </div>
            
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contact@3tierfitness.com</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </Card>
          
          <div className="text-6xl font-bold font-heading bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            3Tier Fitness
          </div>
        </div>
      ),
    },
  ];

  return (
    <div ref={containerRef} className="relative" style={{ position: 'relative' }}>
      <ScrollProgress />
      
      <div className="relative" style={{ height: `${sections.length * 100}vh`, position: 'relative' }}>
        {sections.map((section, index) => {
          const isFirst = index === 0;
          const isLast = index === sections.length - 1;
          
          const fadeInProgress = index / sections.length;
          const fadeOutProgress = (index + 1) / sections.length;
          
          const opacityInputs = isFirst 
            ? [0, fadeOutProgress - 0.1, fadeOutProgress]
            : isLast 
            ? [fadeInProgress - 0.1, fadeInProgress, 1]
            : [Math.max(0, fadeInProgress - 0.1), fadeInProgress, fadeOutProgress, Math.min(1, fadeOutProgress + 0.1)];
          
          const opacityOutputs = isFirst
            ? [1, 1, 0]
            : isLast
            ? [0, 1, 1]
            : [0, 1, 1, 0];

          const scaleInputs = opacityInputs;
          const scaleOutputs = isFirst
            ? [1, 1, 1.1]
            : isLast
            ? [0.9, 1, 1]
            : [0.9, 1, 1, 1.1];

          const yInputs = opacityInputs;
          const yOutputs = isFirst
            ? [0, 0, -50]
            : isLast
            ? [50, 0, 0]
            : [50, 0, 0, -50];

          const opacity = useTransform(scrollYProgress, opacityInputs, opacityOutputs);
          const scale = useTransform(scrollYProgress, scaleInputs, scaleOutputs);
          const y = useTransform(scrollYProgress, yInputs, yOutputs);

          return (
            <motion.section
              key={section.id}
              style={{
                opacity,
                scale,
                y,
              }}
              className="fixed inset-0 flex items-center justify-center"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} -z-10`} />
              <motion.div
                className="absolute inset-0 -z-10"
                animate={{
                  backgroundPosition: ['0% 0%', '100% 100%'],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.1) 0%, transparent 50%)`,
                  backgroundSize: '200% 200%',
                }}
              />
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl z-10 overflow-auto max-h-screen">
                {section.component}
              </div>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}
