import { ArrowRight } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      title: "Material Selection",
      desc: "Sourcing premium cement, clean washed sand, and graded ballast. Materials are tested for impurities before entering the batching plant.",
      image: "bg-muted" // placeholder color
    },
    {
      title: "Production & Moulding",
      desc: "Automated batching ensures perfect mix ratios. High-frequency vibration tables remove air voids, creating dense, impermeable concrete within steel moulds.",
      image: "bg-primary/80"
    },
    {
      title: "Quality Inspection",
      desc: "Wet concrete undergoes slump testing. Once demoulded, dimensions are checked against strict tolerances to ensure uniformity.",
      image: "bg-accent"
    },
    {
      title: "Curing & Finishing",
      desc: "Components are moved to controlled curing yards and kept hydrated to ensure the concrete reaches its maximum design strength.",
      image: "bg-[url('/images/process-curing.jpg')] bg-cover bg-center"
    },
    {
      title: "Delivery Ready",
      desc: "Final structural checks are performed. Products are stacked securely, ready for dispatch to your construction site.",
      image: "bg-primary"
    }
  ];

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            Manufacturing <span className="text-accent">Process</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            A look inside our factory. How we turn raw materials into structural-grade precast components.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-20">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2" />
          
          <div className="space-y-12 md:space-y-24 relative z-10">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Content */}
                  <div className={`md:w-1/2 flex flex-col ${isEven ? 'md:items-start md:text-left' : 'md:items-end md:text-right'}`}>
                    <div className="text-accent font-display font-bold text-6xl mb-4 opacity-50">0{index + 1}</div>
                    <h3 className="text-2xl font-display font-bold text-primary uppercase tracking-tight mb-4">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-lg max-w-md">
                      {step.desc}
                    </p>
                  </div>

                  {/* Node (Desktop only) */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background border-4 border-accent items-center justify-center z-20">
                    <div className="w-3 h-3 bg-primary rounded-full" />
                  </div>

                  {/* Image/Visual block */}
                  <div className="md:w-1/2 w-full">
                    <div className={`w-full aspect-[4/3] border border-border shadow-sm relative ${step.image}`}>
                      {/* Inner border style */}
                      <div className="absolute inset-4 border border-white/20" />
                      {!step.image.includes('url') && (
                        <div className="absolute inset-0 flex items-center justify-center text-white/30 font-display text-4xl uppercase tracking-widest font-bold">
                          Step {index + 1}
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
