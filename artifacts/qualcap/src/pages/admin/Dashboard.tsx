import { useGetAdminAnalytics } from '@workspace/api-client-react';
import { Eye, FileText, TrendingUp, AlertCircle } from 'lucide-react';
import { useLocation } from 'wouter';

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const token = localStorage.getItem('qualcap_admin_key');

  const { data: analytics, isLoading, error } = useGetAdminAnalytics({
    request: { headers: { 'x-admin-key': token || '' } }
  });

  if (error) {
    if ((error as any)?.status === 401) {
      localStorage.removeItem('qualcap_admin_key');
      setLocation('/admin/login');
      return null;
    }
    return (
      <div className="p-6 bg-destructive/10 text-destructive border border-destructive/20 flex items-center gap-3">
        <AlertCircle /> Error loading dashboard data.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground">System metrics and website performance.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-32 bg-muted animate-pulse border border-border" />
          <div className="h-32 bg-muted animate-pulse border border-border" />
        </div>
      ) : (
        <>
          {/* Top Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border p-6 shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 bottom-0 opacity-5 group-hover:scale-110 transition-transform text-primary translate-x-4 translate-y-4">
                <Eye size={120} />
              </div>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="w-12 h-12 bg-primary text-white flex items-center justify-center">
                  <Eye size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Total Page Views</p>
                  <h3 className="text-4xl font-display font-bold text-primary">{analytics?.totalPageViews || 0}</h3>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border p-6 shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 bottom-0 opacity-5 group-hover:scale-110 transition-transform text-accent translate-x-4 translate-y-4">
                <FileText size={120} />
              </div>
              <div className="flex items-center gap-4 mb-4 relative z-10">
                <div className="w-12 h-12 bg-accent text-white flex items-center justify-center">
                  <FileText size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Total Quote Requests</p>
                  <h3 className="text-4xl font-display font-bold text-primary">{analytics?.totalQuoteRequests || 0}</h3>
                </div>
              </div>
            </div>
          </div>

          {/* Popular Pages */}
          <div className="bg-card border border-border mt-8">
            <div className="px-6 py-4 border-b border-border flex items-center gap-3">
              <TrendingUp className="text-accent" size={20} />
              <h2 className="text-lg font-bold uppercase tracking-wide text-primary">Most Visited Pages</h2>
            </div>
            <div className="p-0">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted text-muted-foreground font-bold uppercase tracking-wider text-xs border-b border-border">
                  <tr>
                    <th className="px-6 py-3">Page Path</th>
                    <th className="px-6 py-3 text-right">Views</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {analytics?.popularPages?.length === 0 ? (
                    <tr><td colSpan={2} className="px-6 py-8 text-center text-muted-foreground">No tracking data yet.</td></tr>
                  ) : (
                    analytics?.popularPages?.map((page, idx) => (
                      <tr key={idx} className="hover:bg-muted/50">
                        <td className="px-6 py-4 font-mono text-primary">{page.path}</td>
                        <td className="px-6 py-4 text-right font-bold">{page.views}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
