// Fallbacks to avoid creating all admin CRUD pages right now, we can create Team, Testimonials, Certs similarly
import { useState } from 'react';
import { useLocation } from 'wouter';
import { 
  useListTeamMembers, 
  useCreateTeamMember, 
  useUpdateTeamMember, 
  useDeleteTeamMember 
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListTeamMembersQueryKey } from '@workspace/api-client-react';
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
  name: z.string().min(1),
  role: z.string().min(1),
  description: z.string().min(1),
  photoUrl: z.string().url(),
});

export default function AdminTeam() {
  const [, setLocation] = useLocation();
  const token = localStorage.getItem('qualcap_admin_key');
  const reqConfig = { request: { headers: { 'x-admin-key': token || '' } } };
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: team, isLoading, error } = useListTeamMembers();
  const create = useCreateTeamMember(reqConfig);
  const update = useUpdateTeamMember(reqConfig);
  const del = useDeleteTeamMember(reqConfig);

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', role: '', description: '', photoUrl: '' }
  });

  if (error && (error as any)?.status === 401) {
    localStorage.removeItem('qualcap_admin_key');
    setLocation('/admin/login');
    return null;
  }

  const onSubmit = (data: z.infer<typeof schema>) => {
    if (editingId) {
      update.mutate({ id: editingId, data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTeamMembersQueryKey() });
          setIsOpen(false); toast({ title: 'Saved' });
        }
      });
    } else {
      create.mutate({ data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTeamMembersQueryKey() });
          setIsOpen(false); toast({ title: 'Created' });
        }
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete?')) {
      del.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListTeamMembersQueryKey() });
          toast({ title: 'Deleted' });
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Team Members</h1>
        </div>
        <Button onClick={() => { setEditingId(null); form.reset({ name: '', role: '', description: '', photoUrl: '' }); setIsOpen(true); }} className="bg-primary rounded-none uppercase font-bold tracking-wide">
          <Plus size={18} className="mr-2" /> Add Member
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="rounded-none border-t-4 border-t-accent">
          <DialogHeader><DialogTitle className="font-display uppercase tracking-wide text-xl">{editingId ? 'Edit' : 'New'}</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Name</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="role" render={({ field }) => (
                <FormItem><FormLabel>Role</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="photoUrl" render={({ field }) => (
                <FormItem><FormLabel>Photo URL</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea className="rounded-none h-24" {...field}/></FormControl><FormMessage/></FormItem>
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
                <th className="px-6 py-3">Details</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {team?.map(item => (
                <tr key={item.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary">{item.name}</div>
                    <div className="text-xs text-muted-foreground">{item.role}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon" className="rounded-none h-8 w-8" onClick={() => { setEditingId(item.id); form.reset(item); setIsOpen(true); }}><Edit size={14} /></Button>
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
