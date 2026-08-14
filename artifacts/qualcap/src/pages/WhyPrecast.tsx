import { Zap, Clock, ShieldCheck, Banknote, Hammer } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function WhyPrecast() {
  const points = [
    {
      icon: Clock,
      title: "Faster Completion",
      desc: "Precast components eliminate the waiting time for concrete curing on site. Slabs can be installed and immediately loaded, accelerating your construction schedule by weeks or even months.",
      stat: "40%",
      statLabel: "Faster than traditional"
    },
    {
      icon: ShieldCheck,
      title: "Consistent Quality",
      desc: "Manufactured in a controlled factory environment, precast concrete is immune to weather delays and site inconsistencies. Every beam and block meets exact strength and dimensional tolerances.",
      stat: "100%",
      statLabel: "Quality Controlled"
    },
    {
      icon: Banknote,
      title: "Cost Efficiency",
      desc: "Reduce the need for extensive timber formwork, skilled on-site carpentry, and long labor hours. Precast solutions offer a predictable, fixed cost with minimal material wastage.",
      stat: "30%",
      statLabel: "Savings on formwork"
    },
    {
      icon: Hammer,
      title: "Lightweight & Durable",
      desc: "Hollow blocks and optimized T-beams reduce the dead load of the structure without compromising strength. This can lead to savings in the foundational requirements of the building.",
      stat: "High",
      statLabel: "Strength-to-weight ratio"
    },
    {
      icon: Zap,
      title: "Modern Solution",
      desc: "As cities grow, sites become tighter. Precast allows for cleaner, less congested construction sites with \"just-in-time\" delivery, making it the preferred choice for modern urban development.",
      stat: "Clean",
      statLabel: "Site Environment"
    }
  ];

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-6">
            Why <span className="text-accent">Precast?</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            The traditional way of pouring concrete on-site is slow, unpredictable, and labor-intensive. Precast concrete is the engineered alternative.
          </p>
        </div>

        {/* Hero image for Why Precast */}
        <div className="w-full aspect-[21/9] bg-muted mb-20 relative overflow-hidden border border-border">
          <img 
            src="/images/installation-site.jpg" 
            alt="Precast installation" 
            className="w-full h-full object-cover grayscale-[30%]"
          />
          <div className="absolute inset-0 bg-primary/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase tracking-widest text-center px-4">
              Work Smarter, Not Harder
            </h2>
          </div>
        </div>

        {/* 5 Points Grid */}
        <div className="space-y-16 lg:space-y-24">
          {points.map((point, index) => {
            const Icon = point.icon;
            const isEven = index % 2 !== 0;
            return (
              <div key={index} className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-center">
                <div className={`lg:w-1/2 flex justify-center ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="relative w-full max-w-sm aspect-square bg-card border border-border p-8 flex flex-col items-center justify-center text-center group hover:border-accent transition-colors shadow-sm">
                    <Icon size={80} className="text-muted-foreground mb-6 group-hover:text-accent transition-colors" />
                    <div className="font-display font-bold text-5xl text-primary mb-2">{point.stat}</div>
                    <div className="text-sm font-bold uppercase tracking-widest text-accent">{point.statLabel}</div>
                    
                    {/* Decorative corners */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/20" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/20" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/20" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/20" />
                  </div>
                </div>
                
                <div className={`lg:w-1/2 ${isEven ? 'lg:order-1 lg:text-right' : ''}`}>
                  <div className={`flex items-center gap-4 mb-4 ${isEven ? 'justify-end' : ''}`}>
                    <span className="text-5xl font-display font-bold text-muted opacity-50">0{index + 1}</span>
                    <h3 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">{point.title}</h3>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <h3 className="text-2xl font-display font-bold text-primary uppercase mb-8">Ready to transition to precast?</h3>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-accent text-white font-bold uppercase tracking-wider rounded-none h-14 px-12 transition-colors">
              Speak to an Engineer
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
