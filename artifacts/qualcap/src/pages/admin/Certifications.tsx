// Admin Certifications
import { useState } from 'react';
import { useLocation } from 'wouter';
import { 
  useListCertifications, 
  useCreateCertification, 
  useDeleteCertification 
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListCertificationsQueryKey } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const schema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  imageUrl: z.string().url(),
});

export default function AdminCertifications() {
  const [, setLocation] = useLocation();
  const token = localStorage.getItem('qualcap_admin_key');
  const reqConfig = { request: { headers: { 'x-admin-key': token || '' } } };
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: list, isLoading, error } = useListCertifications();
  const create = useCreateCertification(reqConfig);
  const del = useDeleteCertification(reqConfig);

  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', description: '', imageUrl: '' }
  });

  if (error && (error as any)?.status === 401) {
    localStorage.removeItem('qualcap_admin_key');
    setLocation('/admin/login');
    return null;
  }

  const onSubmit = (data: z.infer<typeof schema>) => {
    create.mutate({ data }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListCertificationsQueryKey() });
        setIsOpen(false); toast({ title: 'Created' });
      }
    });
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete?')) {
      del.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListCertificationsQueryKey() });
          toast({ title: 'Deleted' });
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Certifications</h1>
        <Button onClick={() => { form.reset({ name: '', description: '', imageUrl: '' }); setIsOpen(true); }} className="bg-primary rounded-none uppercase font-bold tracking-wide">
          <Plus size={18} className="mr-2" /> Add
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="rounded-none border-t-4 border-t-accent">
          <DialogHeader><DialogTitle className="font-display uppercase tracking-wide text-xl">New Certification</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Name</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="imageUrl" render={({ field }) => (
                <FormItem><FormLabel>Image URL (Logo)</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea className="rounded-none h-24" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <Button type="submit" disabled={create.isPending} className="w-full rounded-none bg-primary uppercase font-bold tracking-widest">
                Save
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <div className="bg-card border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground font-bold uppercase tracking-wider text-xs border-b border-border">
              <tr>
                <th className="px-6 py-3">Certification</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list?.map(item => (
                <tr key={item.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4 flex items-center gap-4">
                    <img src={item.imageUrl} className="w-12 h-12 object-contain" />
                    <div>
                      <div className="font-bold text-primary">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="outline" size="icon" className="rounded-none h-8 w-8 text-destructive hover:bg-destructive hover:text-white" onClick={() => handleDelete(item.id)}><Trash2 size={14} /></Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
}
