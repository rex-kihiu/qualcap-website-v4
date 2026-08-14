// Admin Testimonials
import { useState } from 'react';
import { useLocation } from 'wouter';
import { 
  useListTestimonials, 
  useCreateTestimonial, 
  useUpdateTestimonial, 
  useDeleteTestimonial 
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListTestimonialsQueryKey } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const schema = z.object({
  customerName: z.string().min(1),
  companyName: z.string().min(1),
  review: z.string().min(1),
  rating: z.coerce.number().min(1).max(5),
  photoUrl: z.string().url().or(z.literal('')).nullable(),
});

export default function AdminTestimonials() {
  const [, setLocation] = useLocation();
  const token = localStorage.getItem('qualcap_admin_key');
  const reqConfig = { request: { headers: { 'x-admin-key': token || '' } } };
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: list, isLoading, error } = useListTestimonials();
  const create = useCreateTestimonial(reqConfig);
  const update = useUpdateTestimonial(reqConfig);
  const del = useDeleteTestimonial(reqConfig);

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { customerName: '', companyName: '', review: '', rating: 5, photoUrl: '' }
  });

  if (error && (error as any)?.status === 401) {
    localStorage.removeItem('qualcap_admin_key');
    setLocation('/admin/login');
    return null;
  }

  const onSubmit = (data: z.infer<typeof schema>) => {
    const payload = { ...data, photoUrl: data.photoUrl || null };
    if (editingId) {
      update.mutate({ id: editingId, data: payload }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });
          setIsOpen(false); toast({ title: 'Saved' });
        }
      });
    } else {
      create.mutate({ data: payload }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });
          setIsOpen(false); toast({ title: 'Created' });
        }
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete?')) {
      del.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTestimonialsQueryKey() });
          toast({ title: 'Deleted' });
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Testimonials</h1>
        <Button onClick={() => { setEditingId(null); form.reset({ customerName: '', companyName: '', review: '', rating: 5, photoUrl: '' }); setIsOpen(true); }} className="bg-primary rounded-none uppercase font-bold tracking-wide">
          <Plus size={18} className="mr-2" /> Add
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="rounded-none border-t-4 border-t-accent">
          <DialogHeader><DialogTitle className="font-display uppercase tracking-wide text-xl">{editingId ? 'Edit' : 'New'}</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="customerName" render={({ field }) => (
                <FormItem><FormLabel>Name</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="companyName" render={({ field }) => (
                <FormItem><FormLabel>Company</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="rating" render={({ field }) => (
                <FormItem><FormLabel>Rating (1-5)</FormLabel><FormControl><Input type="number" min="1" max="5" className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="photoUrl" render={({ field }) => (
                <FormItem><FormLabel>Photo URL</FormLabel><FormControl><Input className="rounded-none" {...field} value={field.value || ''}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="review" render={({ field }) => (
                <FormItem><FormLabel>Review</FormLabel><FormControl><Textarea className="rounded-none h-24" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <Button type="submit" disabled={create.isPending || update.isPending} className="w-full rounded-none bg-primary uppercase font-bold tracking-widest">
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
                <th className="px-6 py-3">Client</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {list?.map(item => (
                <tr key={item.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary">{item.customerName} - {item.companyName}</div>
                    <div className="text-xs text-muted-foreground line-clamp-1">{item.review}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon" className="rounded-none h-8 w-8" onClick={() => { 
                        setEditingId(item.id); 
                        form.reset({...item, photoUrl: item.photoUrl || ''}); 
                        setIsOpen(true); 
                      }}><Edit size={14} /></Button>
                      <Button variant="outline" size="icon" className="rounded-none h-8 w-8 text-destructive hover:bg-destructive hover:text-white" onClick={() => handleDelete(item.id)}><Trash2 size={14} /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
}
