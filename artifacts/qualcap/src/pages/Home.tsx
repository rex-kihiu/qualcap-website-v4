import { Link } from 'wouter';
import { useGetCompanyInfo, useListProducts, useListProjects, useListTestimonials } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, HardHat, TrendingUp, Building } from 'lucide-react';

export default function Home() {
  const { data: company } = useGetCompanyInfo();
  const { data: products } = useListProducts();
  const { data: projects } = useListProjects();
  const { data: testimonials } = useListTestimonials();

  const whyChooseUs = [
    { icon: ShieldCheck, title: "Engineering Grade", desc: "Manufactured to exact tolerances for structural integrity." },
    { icon: Zap, title: "Rapid Installation", desc: "Accelerate your construction timeline by up to 40%." },
    { icon: TrendingUp, title: "Cost Effective", desc: "Reduce labor costs and minimize material wastage." },
    { icon: HardHat, title: "Expert Support", desc: "Technical guidance from selection to final installation." }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-factory.jpg" 
            alt="Qualcap precast factory yard" 
            className="w-full h-full object-cover opacity-30 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/20 border border-accent/50 text-accent font-mono text-xs uppercase tracking-widest mb-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Nationwide Delivery in Kenya
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              Building the Future with <span className="text-accent">Quality Precast</span> Solutions.
            </h1>
            <p className="text-lg md:text-xl text-muted mb-10 max-w-2xl leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              {company?.slogan || "Premium T-Beams and Hollow Blocks engineered for strength, durability, and faster construction."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
              <Link href="/products">
                <Button size="lg" className="bg-accent hover:bg-white hover:text-primary text-white font-bold uppercase tracking-wider rounded-none h-14 px-8 w-full sm:w-auto text-sm border-2 border-accent hover:border-white transition-all">
                  Explore Products
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 text-white font-bold uppercase tracking-wider rounded-none h-14 px-8 w-full sm:w-auto text-sm border-2 border-white/30 backdrop-blur-sm transition-all">
                  Request Quotation
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative structural line */}
        <div className="absolute bottom-0 right-0 w-2/3 h-1 bg-gradient-to-r from-transparent via-accent to-accent" />
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-mono text-accent uppercase tracking-widest font-bold mb-3">Our Core Offerings</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-primary uppercase tracking-tight">Engineered Precast Materials</h3>
            </div>
            <Link href="/products" className="hidden md:flex items-center gap-2 text-primary font-bold uppercase tracking-wide text-sm hover:text-accent transition-colors group">
              View All Products
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products?.slice(0, 3).map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`} className="group block">
                <div className="bg-card border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-accent/30 h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img 
                      src={product.imageUrl || '/images/product-tbeams.jpg'} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                    <div className="absolute bottom-4 left-4 bg-white text-primary text-xs font-bold px-3 py-1 uppercase tracking-wide shadow-sm">
                      View Details
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h4 className="text-xl font-display font-bold text-primary mb-3 uppercase tracking-tight">{product.name}</h4>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                      {product.description}
                    </p>
                    <div className="flex items-center gap-2 text-accent text-sm font-bold uppercase tracking-wide mt-auto">
                      Technical Specs <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-8 md:hidden text-center">
            <Link href="/products">
              <Button variant="outline" className="w-full border-2 border-primary text-primary font-bold uppercase tracking-wider rounded-none h-12">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-mono text-accent uppercase tracking-widest font-bold mb-3">The Qualcap Advantage</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-tight">Why Contractors Trust Us</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-white/5 border border-white/10 p-8 hover:bg-white/10 transition-colors backdrop-blur-sm">
                  <div className="w-12 h-12 bg-accent flex items-center justify-center mb-6">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h4 className="text-lg font-display font-bold uppercase tracking-wide mb-3">{item.title}</h4>
                  <p className="text-secondary text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <Link href="/why-precast">
              <Button variant="outline" className="bg-transparent hover:bg-white text-white hover:text-primary font-bold uppercase tracking-wider rounded-none h-12 px-8 text-sm border-2 border-white transition-all">
                Learn Why Precast is the Future
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Quality Assurance Preview */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <div className="relative aspect-square md:aspect-video w-full">
                <img 
                  src="/images/quality-assurance.jpg" 
                  alt="Quality assurance testing" 
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-accent p-8 text-white max-w-xs shadow-xl hidden md:block">
                  <h4 className="font-display font-bold text-2xl uppercase leading-none mb-2">100%</h4>
                  <p className="text-sm font-bold tracking-wide uppercase">Quality Tested</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 order-1 lg:order-2">
              <h2 className="text-sm font-mono text-accent uppercase tracking-widest font-bold mb-3">Uncompromising Standards</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-primary uppercase tracking-tight mb-6">Quality You Can Depend On</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                At Qualcap, quality is not a buzzword—it is a measurable metric. Every batch of precast concrete undergoes rigorous strength testing and dimensional verification to ensure structural integrity for your projects.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Sourced premium raw materials",
                  "Automated batching for consistent mixes",
                  "Controlled curing environments",
                  "Pre-delivery structural load testing"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={20} />
                    <span className="text-primary font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/quality">
                <Button className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider rounded-none h-14 px-8 text-sm">
                  View Certifications & Process
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects (if any) */}
      {projects && projects.length > 0 && (
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-sm font-mono text-accent uppercase tracking-widest font-bold mb-3">Our Track Record</h2>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-primary uppercase tracking-tight">Recent Projects</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.slice(0, 4).map(project => (
                <div key={project.id} className="group relative overflow-hidden bg-primary aspect-video">
                  <img 
                    src={project.imageUrl || '/images/installation-site.jpg'} 
                    alt={project.name}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
                    <div className="flex justify-between items-end">
                      <div>
                        <div className="text-accent text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                          <Building size={14} /> {project.category}
                        </div>
                        <h4 className="text-xl md:text-2xl font-display font-bold text-white mb-1 uppercase">{project.name}</h4>
                        <p className="text-secondary text-sm flex items-center gap-1">
                          {project.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <Link href="/projects">
                <Button variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold uppercase tracking-wider rounded-none h-14 px-10 text-sm transition-colors">
                  View All Projects
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-accent relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase tracking-tight mb-6">
            Ready to Build With Confidence?
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto mb-10 font-medium">
            Contact our engineering sales team for competitive quotations, technical support, and site visits across Kenya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider rounded-none h-14 px-10 border-2 border-primary">
                Get a Quote
              </Button>
            </Link>
            <a href={company?.whatsappNumber ? `https://wa.me/${company.whatsappNumber.replace(/[^0-9]/g, '')}` : '#'} target="_blank" rel="noreferrer">
              <Button size="lg" variant="outline" className="bg-transparent hover:bg-white text-white hover:text-primary font-bold uppercase tracking-wider rounded-none h-14 px-10 border-2 border-white transition-colors">
                Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
