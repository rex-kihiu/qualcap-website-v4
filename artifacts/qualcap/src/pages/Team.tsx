import { useListTeamMembers } from '@workspace/api-client-react';
import { Users } from 'lucide-react';

export default function Team() {
  const { data: team, isLoading } = useListTeamMembers();

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            Meet The <span className="text-accent">Team</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mx-auto mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The engineering minds and operational leaders behind Qualcap's precast manufacturing excellence.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1,2,3,4].map(i => <div key={i} className="aspect-[3/4] bg-muted animate-pulse" />)}
          </div>
        ) : !team || team.length === 0 ? (
          <div className="text-center py-24 bg-card border border-border">
            <Users size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-display font-bold text-primary uppercase tracking-tight mb-2">Team Coming Soon</h3>
            <p className="text-muted-foreground">We are updating our leadership profiles.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {team.map(member => (
              <div key={member.id} className="group">
                <div className="aspect-square bg-muted relative mb-6 overflow-hidden border border-border">
                  {member.photoUrl ? (
                    <img 
                      src={member.photoUrl} 
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary/5">
                      <Users size={64} className="text-primary/20" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors" />
                </div>
                
                <h3 className="text-2xl font-display font-bold text-primary uppercase tracking-tight mb-1">{member.name}</h3>
                <p className="text-accent font-bold text-sm uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
