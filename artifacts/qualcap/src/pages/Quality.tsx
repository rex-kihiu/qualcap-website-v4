import { useListCertifications } from '@workspace/api-client-react';
import { ShieldCheck, Ruler, Scale, CheckCircle2 } from 'lucide-react';

export default function Quality() {
  const { data: certifications, isLoading } = useListCertifications();

  const qaSteps = [
    {
      icon: Scale,
      title: 'Material Testing',
      desc: 'All raw materials (cement, sand, ballast, aggregates) undergo rigorous screening before entering the batching plant to ensure zero impurities.'
    },
    {
      icon: Ruler,
      title: 'Dimensional Accuracy',
      desc: 'Moulds are constantly calibrated. We guarantee dimensional tolerances to millimeters, ensuring smooth on-site assembly.'
    },
    {
      icon: ShieldCheck,
      title: 'Compressive Strength',
      desc: 'Random samples from every batch are cured and crushed in our testing lab to verify they meet structural load-bearing requirements.'
    }
  ];

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            Quality <span className="text-accent">Assurance</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            In construction, quality is non-negotiable. Our internal QA processes ensure every product leaving our yard is structural-grade.
          </p>
        </div>

        {/* QA Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {qaSteps.map((step, i) => (
            <div key={i} className="bg-primary text-white p-8 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-500">
                <step.icon size={160} />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-accent flex items-center justify-center mb-6">
                  <step.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-display font-bold uppercase tracking-tight mb-4">{step.title}</h3>
                <p className="text-secondary leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testing Facility Section */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-24 bg-card border border-border p-8 lg:p-12">
          <div className="lg:w-1/2">
            <h2 className="text-sm font-mono text-accent uppercase tracking-widest font-bold mb-3">Internal Laboratory</h2>
            <h3 className="text-3xl font-display font-bold text-primary uppercase tracking-tight mb-6">Continuous Verification</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We do not rely on guesswork. Qualcap operates an internal quality testing protocol where batch samples are subjected to crushing tests at 7, 14, and 28 days to verify strength curves.
            </p>
            <ul className="space-y-4">
              {[
                "Automated concrete batching",
                "Slump tests on wet concrete",
                "Vibration compaction verification",
                "Controlled curing timeline"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-accent shrink-0" />
                  <span className="font-bold text-primary text-sm uppercase tracking-wide">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2">
            <img 
              src="/images/quality-assurance.jpg" 
              alt="Concrete testing" 
              className="w-full aspect-[4/3] object-cover border-4 border-white shadow-lg bg-muted"
            />
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Certifications & Compliance</h2>
            <div className="w-16 h-1 bg-accent mx-auto mt-6" />
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[1,2,3,4].map(i => <div key={i} className="h-40 bg-muted animate-pulse border border-border" />)}
            </div>
          ) : !certifications || certifications.length === 0 ? (
            <div className="bg-muted p-12 text-center border border-border">
              <ShieldCheck size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="font-bold text-primary uppercase tracking-wide">Compliant with Kenya Bureau of Standards (KEBS)</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {certifications.map(cert => (
                <div key={cert.id} className="bg-card border border-border p-6 flex flex-col items-center text-center hover:border-accent transition-colors group">
                  <div className="w-20 h-20 bg-muted mb-4 p-2 rounded-full overflow-hidden">
                    <img src={cert.imageUrl} alt={cert.name} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <h4 className="font-bold text-primary uppercase tracking-wide text-sm mb-2">{cert.name}</h4>
                  <p className="text-xs text-muted-foreground">{cert.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
