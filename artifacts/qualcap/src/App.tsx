import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useRecordPageView } from '@workspace/api-client-react';

// Layouts
import MainLayout from '@/layouts/MainLayout';
import AdminLayout from '@/layouts/AdminLayout';

// Public Pages
import Home from '@/pages/Home';
import About from '@/pages/About';
import Products from '@/pages/Products';
import ProductDetail from '@/pages/ProductDetail';
import Services from '@/pages/Services';
import WhyPrecast from '@/pages/WhyPrecast';
import Quality from '@/pages/Quality';
import Process from '@/pages/Process';
import Projects from '@/pages/Projects';
import Team from '@/pages/Team';
import Testimonials from '@/pages/Testimonials';
import Brochure from '@/pages/Brochure';
import Contact from '@/pages/Contact';

// Admin Pages
import AdminLogin from '@/pages/admin/Login';
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminProducts from '@/pages/admin/Products';
import AdminProjects from '@/pages/admin/Projects';
import AdminTeam from '@/pages/admin/Team';
import AdminTestimonials from '@/pages/admin/Testimonials';
import AdminCertifications from '@/pages/admin/Certifications';
import AdminCompanyInfo from '@/pages/admin/CompanyInfo';
import AdminQuoteRequests from '@/pages/admin/QuoteRequests';

import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

// PageViewTracker Component
function PageViewTracker() {
  const [location] = useLocation();
  const recordPageView = useRecordPageView();

  useEffect(() => {
    // Only track public paths
    if (!location.startsWith('/admin')) {
      recordPageView.mutate({ data: { path: location } });
    }
  }, [location, recordPageView.mutate]);

  return null;
}

function Router() {
  return (
    <Switch>
      {/* Admin Routes */}
      <Route path="/admin/login" component={AdminLogin} />
      <Route path="/admin/*">
        <AdminLayout>
          <Switch>
            <Route path="/admin" component={AdminDashboard} />
            <Route path="/admin/products" component={AdminProducts} />
            <Route path="/admin/projects" component={AdminProjects} />
            <Route path="/admin/team" component={AdminTeam} />
            <Route path="/admin/testimonials" component={AdminTestimonials} />
            <Route path="/admin/certifications" component={AdminCertifications} />
            <Route path="/admin/company-info" component={AdminCompanyInfo} />
            <Route path="/admin/quotes" component={AdminQuoteRequests} />
            <Route component={NotFound} />
          </Switch>
        </AdminLayout>
      </Route>

      {/* Public Routes */}
      <Route path="*">
        <MainLayout>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/products" component={Products} />
            <Route path="/products/:slug" component={ProductDetail} />
            <Route path="/services" component={Services} />
            <Route path="/why-precast" component={WhyPrecast} />
            <Route path="/quality" component={Quality} />
            <Route path="/process" component={Process} />
            <Route path="/projects" component={Projects} />
            <Route path="/team" component={Team} />
            <Route path="/testimonials" component={Testimonials} />
            <Route path="/brochure" component={Brochure} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </MainLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <PageViewTracker />
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
