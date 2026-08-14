import { useGetCompanyInfo } from '@workspace/api-client-react';
import { Target, Eye, Shield, History, MapPin } from 'lucide-react';

export default function About() {
  const { data: company } = useGetCompanyInfo();

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            About <span className="text-accent">Qualcap</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            {company?.slogan}
          </p>
        </div>

        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div>
            <h2 className="text-sm font-mono text-accent uppercase tracking-widest font-bold mb-3">Our Story</h2>
            <h3 className="text-3xl font-display font-bold text-primary uppercase mb-6">Building The Future</h3>
            <div className="prose prose-lg text-muted-foreground max-w-none">
              <p className="whitespace-pre-wrap">{company?.aboutStory}</p>
            </div>
            
            <div className="mt-10 flex items-center gap-4 bg-muted p-6 border-l-4 border-accent">
              <MapPin size={32} className="text-accent shrink-0" />
              <div>
                <p className="font-bold text-primary uppercase tracking-wide mb-1">Headquarters</p>
                <p className="text-sm text-muted-foreground">{company?.address}</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4" />
            <img 
              src="/images/hero-factory.jpg" 
              alt="Qualcap Factory" 
              className="relative z-10 w-full h-full object-cover grayscale-[10%] border-4 border-white"
            />
            {company?.established && (
              <div className="absolute z-20 top-6 -left-6 bg-accent text-white p-6 shadow-xl">
                <p className="text-xs font-bold uppercase tracking-widest mb-1">Established</p>
                <p className="font-display font-bold text-4xl">{company.established}</p>
              </div>
            )}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          <div className="bg-primary text-white p-10 lg:p-14 relative overflow-hidden group">
            <div className="absolute right-0 top-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500 translate-x-1/4 -translate-y-1/4">
              <Target size={200} />
            </div>
            <div className="relative z-10">
              <Target size={40} className="text-accent mb-6" />
              <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-4">Our Mission</h3>
              <p className="text-secondary leading-relaxed text-lg">{company?.mission}</p>
            </div>
          </div>
          
          <div className="bg-card border border-border p-10 lg:p-14 relative overflow-hidden group hover:border-accent/50 transition-colors">
            <div className="absolute right-0 top-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500 translate-x-1/4 -translate-y-1/4 text-primary">
              <Eye size={200} />
            </div>
            <div className="relative z-10">
              <Eye size={40} className="text-accent mb-6" />
              <h3 className="text-2xl font-display font-bold text-primary uppercase tracking-tight mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">{company?.vision}</p>
            </div>
          </div>
        </div>
        
        {/* Core Values */}
        <div>
          <h2 className="text-sm font-mono text-accent uppercase tracking-widest font-bold mb-3 text-center">Principles</h2>
          <h3 className="text-3xl font-display font-bold text-primary uppercase mb-12 text-center">Core Values</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Uncompromising Quality", desc: "We never cut corners. Our materials meet and exceed industry standards." },
              { icon: History, title: "Reliability & Speed", desc: "We deliver on time, understanding that delays cost money in construction." },
              { icon: Target, title: "Precision Engineering", desc: "Accuracy in manufacturing ensures smooth installation on site." },
            ].map((value, i) => (
              <div key={i} className="bg-card p-8 border-t-4 border-accent shadow-sm">
                <value.icon size={32} className="text-accent mb-6" />
                <h4 className="text-xl font-display font-bold text-primary uppercase tracking-tight mb-3">{value.title}</h4>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
