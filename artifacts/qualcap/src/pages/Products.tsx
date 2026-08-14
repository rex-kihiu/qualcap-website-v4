import { useListProducts } from '@workspace/api-client-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { ArrowRight, PackageX } from 'lucide-react';

export default function Products() {
  const { data: products, isLoading } = useListProducts();

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            Our <span className="text-accent">Products</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Engineered precast concrete solutions manufactured to precise tolerances for maximum structural integrity.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-muted rounded-none h-[400px]" />
            ))}
          </div>
        ) : !products || products.length === 0 ? (
          <div className="text-center py-24 bg-card border border-border">
            <PackageX size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-display font-bold text-primary uppercase tracking-tight mb-2">No Products Found</h3>
            <p className="text-muted-foreground">We are currently updating our product catalog. Please check back later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`} className="group block">
                <div className="bg-card border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-accent/30 h-full flex flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img 
                      src={product.imageUrl || '/images/product-tbeams.jpg'} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h2 className="text-2xl font-display font-bold text-primary mb-3 uppercase tracking-tight">{product.name}</h2>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1 leading-relaxed">
                      {product.description}
                    </p>
                    <div className="pt-6 border-t border-border mt-auto flex items-center justify-between">
                      <span className="text-accent text-sm font-bold uppercase tracking-wide">Technical Specs</span>
                      <Button variant="ghost" size="icon" className="group-hover:bg-accent group-hover:text-white transition-colors rounded-none">
                        <ArrowRight size={20} />
                      </Button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        
        {/* Help box */}
        <div className="mt-20 bg-primary text-white p-10 flex flex-col md:flex-row items-center justify-between gap-8 border-l-8 border-accent">
          <div>
            <h3 className="text-2xl font-display font-bold uppercase tracking-tight mb-2">Need a custom solution?</h3>
            <p className="text-secondary text-lg">Our engineering team can assist with structural calculations and custom sizing.</p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button size="lg" className="bg-accent hover:bg-white hover:text-primary text-white font-bold uppercase tracking-wider rounded-none h-14 px-8 border-2 border-accent transition-colors">
              Contact Engineering
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
