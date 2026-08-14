import { useListTestimonials } from '@workspace/api-client-react';
import { Quote, Star, MessageSquareQuote } from 'lucide-react';

export default function Testimonials() {
  const { data: testimonials, isLoading } = useListTestimonials();

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            Client <span className="text-accent">Testimonials</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Hear what contractors, engineers, and developers say about our precast solutions.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1,2,3,4].map(i => <div key={i} className="h-64 bg-muted animate-pulse" />)}
          </div>
        ) : !testimonials || testimonials.length === 0 ? (
          <div className="text-center py-24 bg-card border border-border">
            <MessageSquareQuote size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-display font-bold text-primary uppercase tracking-tight mb-2">Reviews Coming Soon</h3>
            <p className="text-muted-foreground">We are compiling feedback from our recent projects.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-card border border-border p-8 lg:p-10 hover:border-accent transition-colors relative group">
                <Quote size={80} className="absolute right-6 top-6 text-muted-foreground/10 group-hover:text-accent/10 transition-colors" />
                
                <div className="flex gap-1 mb-6 text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < testimonial.rating ? "currentColor" : "none"} className={i < testimonial.rating ? "" : "text-muted-foreground/30"} />
                  ))}
                </div>
                
                <p className="text-lg text-primary font-medium leading-relaxed mb-8 relative z-10 italic">
                  "{testimonial.review}"
                </p>
                
                <div className="flex items-center gap-4 mt-auto">
                  {testimonial.photoUrl ? (
                    <img src={testimonial.photoUrl} alt={testimonial.customerName} className="w-14 h-14 object-cover border-2 border-border" />
                  ) : (
                    <div className="w-14 h-14 bg-muted flex items-center justify-center border-2 border-border font-display font-bold text-primary text-xl">
                      {testimonial.customerName.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-primary uppercase tracking-tight">{testimonial.customerName}</p>
                    <p className="text-sm text-accent font-bold uppercase tracking-widest">{testimonial.companyName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
