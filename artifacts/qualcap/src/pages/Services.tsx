import { Calculator, Truck, Wrench, SearchCheck, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export default function Services() {
  const services = [
    {
      icon: Calculator,
      title: 'Detailed Quotations & Estimates',
      description: 'We provide accurate, transparent pricing based on your architectural drawings. Our engineering team calculates exact quantities needed for T-Beams and hollow blocks, ensuring you only pay for what your project requires.',
      features: ['Bill of Quantities analysis', 'Load bearing calculations', 'Transparent pricing', 'Bulk order discounts']
    },
    {
      icon: Truck,
      title: 'Nationwide Delivery',
      description: 'Reliable logistics is crucial in construction. We operate a fleet of heavy-duty transport vehicles capable of delivering precast concrete materials directly to your site, anywhere in Kenya, exactly when you need them.',
      features: ['GPS tracked fleet', 'Careful offloading', 'On-time guarantee', 'Remote site access']
    },
    {
      icon: Wrench,
      title: 'Installation Support',
      description: 'Precast components require specific handling. While we do not install, we provide comprehensive technical guidance, installation manuals, and expert advice to your on-site contractors to ensure perfect placement.',
      features: ['Handling guidelines', 'Propping recommendations', 'Safety protocols', 'Technical manuals']
    },
    {
      icon: SearchCheck,
      title: 'Site Visits & Consultation',
      description: 'Complex projects require on-ground understanding. Our technical sales team can visit your construction site to assess access, advise on span requirements, and solve potential logistical challenges before delivery.',
      features: ['Access assessment', 'Span measurements', 'Contractor briefing', 'Logistical planning']
    }
  ];

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            Our <span className="text-accent">Services</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Beyond manufacturing premium precast concrete, we provide end-to-end support to ensure your construction project succeeds.
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 !== 0;
            return (
              <div key={index} className="bg-card border border-border flex flex-col lg:flex-row overflow-hidden group">
                <div className={`lg:w-2/5 p-10 lg:p-14 bg-muted flex items-center justify-center relative overflow-hidden ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                  <Icon size={120} className="text-primary/10 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Icon size={64} className="text-accent drop-shadow-xl" />
                  </div>
                </div>
                
                <div className={`lg:w-3/5 p-10 lg:p-14 flex flex-col justify-center ${isEven ? 'lg:order-1' : ''}`}>
                  <h2 className="text-3xl font-display font-bold text-primary uppercase tracking-tight mb-4">{service.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8">{service.description}</p>
                  
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                        <span className="font-bold text-sm uppercase tracking-wide text-primary">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Delivery Area CTA */}
        <div className="mt-24 bg-primary text-white p-12 lg:p-16 relative overflow-hidden text-center">
          <div className="absolute inset-0 opacity-10">
             <MapPin size={400} className="absolute -right-20 -top-20" />
          </div>
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-display font-bold uppercase tracking-tight mb-6">Delivering Across Kenya</h2>
            <p className="text-lg text-secondary mb-10 leading-relaxed">
              From our headquarters in Kiambu County, our fleet reaches construction sites nationwide. We coordinate closely with your site manager to ensure deliveries align perfectly with your construction schedule.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-accent hover:bg-white hover:text-primary text-white font-bold uppercase tracking-wider rounded-none h-14 px-10 border-2 border-accent transition-colors">
                Request Delivery Quote
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
