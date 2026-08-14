import { useState } from 'react';
import { useLocation } from 'wouter';
import { useAdminLogin } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { HardHat, Lock } from 'lucide-react';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [, setLocation] = useLocation();
  const loginMutation = useAdminLogin();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    loginMutation.mutate({ data: { password } }, {
      onSuccess: (data) => {
        localStorage.setItem('qualcap_admin_key', data.key);
        setLocation('/admin');
      },
      onError: () => {
        setError('Invalid password');
      }
    });
  };

  return (
    <div className="min-h-screen bg-muted/50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
          <div className="bg-primary text-white p-3 inline-flex items-center justify-center shadow-lg">
            <HardHat size={32} />
          </div>
        </div>
        <h2 className="text-center text-3xl font-display font-bold text-primary uppercase tracking-tight">
          Admin Control
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground uppercase tracking-widest font-bold">
          Restricted Access
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 shadow sm:rounded-none sm:px-10 border-t-4 border-accent">
          <form className="space-y-6" onSubmit={handleLogin}>
            {error && (
              <div className="bg-destructive/10 text-destructive text-sm p-3 font-medium text-center border border-destructive/20">
                {error}
              </div>
            )}
            
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-primary uppercase tracking-wide">
                Master Password
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-muted-foreground">
                  <Lock size={18} />
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-12 rounded-none border-border"
                  placeholder="Enter admin password"
                />
              </div>
            </div>

            <div>
              <Button 
                type="submit" 
                className="w-full h-12 rounded-none bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-widest"
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? 'Authenticating...' : 'Authenticate'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
