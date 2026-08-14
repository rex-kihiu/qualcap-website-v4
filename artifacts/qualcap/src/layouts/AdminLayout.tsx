import { ReactNode, useEffect, useState } from 'react';
import { useLocation, Link } from 'wouter';
import { 
  LayoutDashboard, 
  Package, 
  HardHat, 
  Users, 
  MessageSquareQuote, 
  Award, 
  Building2,
  FileText,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('qualcap_admin_key');
    if (!token) {
      setLocation('/admin/login');
    } else {
      setIsReady(true);
    }
  }, [location, setLocation]);

  if (!isReady) return null;

  const handleLogout = () => {
    localStorage.removeItem('qualcap_admin_key');
    setLocation('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Products', path: '/admin/products', icon: Package },
    { name: 'Projects', path: '/admin/projects', icon: HardHat },
    { name: 'Quote Requests', path: '/admin/quotes', icon: FileText },
    { name: 'Team', path: '/admin/team', icon: Users },
    { name: 'Testimonials', path: '/admin/testimonials', icon: MessageSquareQuote },
    { name: 'Certifications', path: '/admin/certifications', icon: Award },
    { name: 'Company Info', path: '/admin/company-info', icon: Building2 },
  ];

  return (
    <div className="min-h-screen bg-muted/40 flex flex-col md:flex-row">
      {/* Mobile header */}
      <div className="md:hidden bg-sidebar text-sidebar-foreground p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="font-display font-bold text-lg text-white">Qualcap <span className="text-accent">Admin</span></div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-sidebar-foreground">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-sidebar text-sidebar-foreground transform transition-transform duration-200 ease-in-out flex flex-col
        md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 hidden md:block">
          <div className="font-display font-bold text-2xl text-white">Qualcap <span className="text-accent">Admin</span></div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto mt-16 md:mt-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            return (
              <Link 
                key={item.path} 
                href={item.path}
                className={`
                  flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors
                  ${isActive 
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-accent' 
                    : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white'}
                `}
                onClick={() => setIsSidebarOpen(false)}
              >
                <Icon size={18} className={isActive ? 'text-accent' : ''} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-sidebar-foreground/70 hover:text-white hover:bg-sidebar-accent"
            onClick={handleLogout}
          >
            <LogOut size={18} className="mr-2" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <main className="flex-1 p-4 md:p-8 pt-6">
          {children}
        </main>
      </div>
      
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
