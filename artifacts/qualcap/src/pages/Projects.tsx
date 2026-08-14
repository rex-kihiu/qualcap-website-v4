import { useState } from 'react';
import { useListProjects } from '@workspace/api-client-react';
import { MapPin, Building, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function Projects() {
  const { data: projects, isLoading } = useListProjects();
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Residential', 'Commercial', 'Institutional', 'Large Construction'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects?.filter(p => p.category === filter);

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            Our <span className="text-accent">Projects</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            See our precast concrete solutions in action across diverse construction sectors in Kenya.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 text-sm font-bold uppercase tracking-wide border-2 transition-colors ${
                filter === cat 
                  ? 'bg-primary text-white border-primary' 
                  : 'bg-transparent text-primary border-border hover:border-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1,2,3,4].map(i => <div key={i} className="h-80 bg-muted animate-pulse" />)}
          </div>
        ) : !filteredProjects || filteredProjects.length === 0 ? (
          <div className="text-center py-24 bg-card border border-border">
            <Building size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-display font-bold text-primary uppercase tracking-tight mb-2">No Projects Found</h3>
            <p className="text-muted-foreground">No projects matching this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map(project => (
              <div key={project.id} className="group bg-card border border-border overflow-hidden hover:border-primary transition-colors flex flex-col">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img 
                    src={project.imageUrl || '/images/installation-site.jpg'} 
                    alt={project.name}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                    {project.category}
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-display font-bold text-primary uppercase tracking-tight mb-3">{project.name}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6 font-medium">
                    <span className="flex items-center gap-1.5"><MapPin size={16} className="text-accent" /> {project.location}</span>
                    <span className="flex items-center gap-1.5"><Calendar size={16} className="text-accent" /> {format(new Date(project.completionDate), 'MMM yyyy')}</span>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>
                  
                  <div className="pt-6 border-t border-border mt-auto">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Products Supplied</p>
                    <p className="text-sm text-secondary font-medium">{project.productsSupplied}</p>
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
