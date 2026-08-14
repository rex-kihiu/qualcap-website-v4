import { useLocation } from 'wouter';
import { useListQuoteRequests } from '@workspace/api-client-react';
import { format } from 'date-fns';

export default function AdminQuoteRequests() {
  const [, setLocation] = useLocation();
  const token = localStorage.getItem('qualcap_admin_key');
  
  const { data: quotes, isLoading, error } = useListQuoteRequests({
    request: { headers: { 'x-admin-key': token || '' } }
  });

  if (error && (error as any)?.status === 401) {
    localStorage.removeItem('qualcap_admin_key');
    setLocation('/admin/login');
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Quote Requests</h1>
          <p className="text-muted-foreground">Inquiries submitted from the public website.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="h-64 bg-muted animate-pulse" />
      ) : (
        <div className="bg-card border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground font-bold uppercase tracking-wider text-xs border-b border-border">
              <tr>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Contact</th>
                <th className="px-6 py-3">Product</th>
                <th className="px-6 py-3">Message</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {!quotes || quotes.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">No quote requests yet.</td></tr>
              ) : (
                quotes.map(quote => (
                  <tr key={quote.id} className="hover:bg-muted/50 align-top">
                    <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">
                      {format(new Date(quote.createdAt), 'dd MMM yyyy')}
                      <br/>
                      <span className="text-xs">{format(new Date(quote.createdAt), 'HH:mm')}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-primary">{quote.name}</div>
                      <div className="text-xs">{quote.phone}</div>
                      <div className="text-xs">{quote.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      {quote.productInterest ? (
                        <span className="bg-accent/10 text-accent px-2 py-1 text-xs font-bold uppercase">{quote.productInterest}</span>
                      ) : (
                        <span className="text-muted-foreground text-xs italic">General</span>
                      )}
                    </td>
                    <td className="px-6 py-4 max-w-xs break-words">
                      <p className="whitespace-pre-wrap">{quote.message}</p>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
