import { useGetCompanyInfo } from '@workspace/api-client-react';
import { Download, FileText, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Brochure() {
  const { data: company, isLoading } = useGetCompanyInfo();

  return (
    <div className="bg-background min-h-screen pt-10 pb-24 flex flex-col items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="bg-card border border-border p-10 lg:p-16 text-center shadow-lg relative overflow-hidden">
          {/* Decorative BG */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-tr-full" />
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-24 bg-primary text-white flex items-center justify-center mb-8 border-4 border-white shadow-md">
              <FileText size={48} />
            </div>
            
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary uppercase tracking-tight mb-4">
              Company <span className="text-accent">Profile</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Download our comprehensive company profile to learn more about our manufacturing capabilities, engineering standards, product specifications, and past projects.
            </p>

            {isLoading ? (
              <Button disabled className="h-14 px-10 rounded-none w-full sm:w-auto">Loading...</Button>
            ) : company?.brochureUrl ? (
              <a href={company.brochureUrl} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                <Button size="lg" className="bg-accent hover:bg-primary text-white font-bold uppercase tracking-wider rounded-none h-14 px-10 w-full sm:w-auto flex items-center gap-3">
                  <Download size={20} />
                  Download PDF Brochure
                </Button>
              </a>
            ) : (
              <div className="bg-muted border border-border p-6 w-full max-w-md flex flex-col items-center gap-3">
                <AlertCircle size={32} className="text-muted-foreground" />
                <p className="font-bold text-primary uppercase tracking-wide">Coming Soon</p>
                <p className="text-sm text-muted-foreground">Our updated company profile is currently being finalized. Please check back later.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
