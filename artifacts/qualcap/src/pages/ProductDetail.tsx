import { useParams, Link } from 'wouter';
import { useListProducts } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle2, ChevronRight } from 'lucide-react';
import NotFound from './not-found';

export default function ProductDetail() {
  const params = useParams();
  const slug = params.slug;
  
  // Since we don't have a direct getProductBySlug endpoint, we fetch all and find
  const { data: products, isLoading } = useListProducts();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-24 min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
      </div>
    );
  }

  const product = products?.find(p => p.slug === slug);

  if (!product && !isLoading) {
    return <NotFound />;
  }

  if (!product) return null;

  return (
    <div className="bg-background min-h-screen pb-24">
      {/* Breadcrumb */}
      <div className="bg-muted py-4 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center text-sm text-muted-foreground font-medium uppercase tracking-wide">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={14} className="mx-2" />
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <ChevronRight size={14} className="mx-2" />
          <span className="text-primary">{product.name}</span>
        </div>
      </div>

      {/* Hero Product Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <Link href="/products" className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wide text-sm hover:text-accent transition-colors mb-8">
          <ArrowLeft size={16} /> Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
          <div className="relative">
            <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4" />
            <img 
              src={product.imageUrl || '/images/product-tbeams.jpg'} 
              alt={product.name}
              className="relative z-10 w-full aspect-square object-cover border-4 border-white shadow-lg bg-muted"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary uppercase tracking-tight mb-6">
              {product.name}
            </h1>
            <div className="w-16 h-1 bg-accent mb-8" />
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 whitespace-pre-wrap">
              {product.description}
            </p>

            <Link href={`/contact?product=${product.slug}`}>
              <Button size="lg" className="bg-accent hover:bg-primary text-white font-bold uppercase tracking-wider rounded-none h-14 px-10 w-full sm:w-auto">
                Request Quotation
              </Button>
            </Link>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card border border-border p-8 hover:border-primary transition-colors">
            <h3 className="text-xl font-display font-bold text-primary uppercase tracking-tight mb-4 border-b border-border pb-4">Applications</h3>
            <ul className="space-y-3">
              {product.applications.split('\n').filter(Boolean).map((app, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm leading-relaxed">{app.replace(/^- /, '')}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-card border border-border p-8 hover:border-primary transition-colors">
            <h3 className="text-xl font-display font-bold text-primary uppercase tracking-tight mb-4 border-b border-border pb-4">Key Benefits</h3>
            <ul className="space-y-3">
              {product.benefits.split('\n').filter(Boolean).map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  <span className="text-muted-foreground text-sm leading-relaxed">{benefit.replace(/^- /, '')}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-primary text-white p-8">
            <h3 className="text-xl font-display font-bold uppercase tracking-tight mb-4 border-b border-white/20 pb-4">Technical Info</h3>
            <div className="prose prose-sm prose-invert">
              <p className="whitespace-pre-wrap text-secondary leading-relaxed">{product.technicalInfo}</p>
            </div>
            
            {product.installationInfo && (
              <>
                <h3 className="text-xl font-display font-bold uppercase tracking-tight mt-8 mb-4 border-b border-white/20 pb-4">Installation</h3>
                <div className="prose prose-sm prose-invert">
                  <p className="whitespace-pre-wrap text-secondary leading-relaxed">{product.installationInfo}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
