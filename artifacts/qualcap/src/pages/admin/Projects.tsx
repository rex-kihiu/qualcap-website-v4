// Basic scaffolding, will be similar to Products.

import { useState } from 'react';
import { useLocation } from 'wouter';
import { 
  useListProjects, 
  useCreateProject, 
  useUpdateProject, 
  useDeleteProject 
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListProjectsQueryKey } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const projectSchema = z.object({
  name: z.string().min(1, 'Required'),
  location: z.string().min(1, 'Required'),
  category: z.enum(['Residential', 'Commercial', 'Institutional', 'Large Construction']),
  productsSupplied: z.string().min(1, 'Required'),
  description: z.string().min(1, 'Required'),
  completionDate: z.string().min(1, 'Required'),
  imageUrl: z.string().url('Must be a valid URL'),
});

export default function AdminProjects() {
  const [, setLocation] = useLocation();
  const token = localStorage.getItem('qualcap_admin_key');
  const reqConfig = { request: { headers: { 'x-admin-key': token || '' } } };
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: projects, isLoading, error } = useListProjects();
  const createProject = useCreateProject(reqConfig);
  const updateProject = useUpdateProject(reqConfig);
  const deleteProject = useDeleteProject(reqConfig);

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: '', location: '', category: 'Residential', productsSupplied: '', 
      description: '', completionDate: new Date().toISOString().split('T')[0], imageUrl: ''
    }
  });

  if (error && (error as any)?.status === 401) {
    localStorage.removeItem('qualcap_admin_key');
    setLocation('/admin/login');
    return null;
  }

  const openNew = () => {
    setEditingId(null);
    form.reset({
      name: '', location: '', category: 'Residential', productsSupplied: '', 
      description: '', completionDate: new Date().toISOString().split('T')[0], imageUrl: ''
    });
    setIsOpen(true);
  };

  const openEdit = (proj: any) => {
    setEditingId(proj.id);
    form.reset({
      ...proj,
      completionDate: proj.completionDate.split('T')[0]
    });
    setIsOpen(true);
  };

  const onSubmit = (data: z.infer<typeof projectSchema>) => {
    const formattedData = {
      ...data,
      completionDate: new Date(data.completionDate).toISOString()
    };
    
    if (editingId) {
      updateProject.mutate({ id: editingId, data: formattedData }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
          setIsOpen(false);
          toast({ title: 'Project updated' });
        }
      });
    } else {
      createProject.mutate({ data: formattedData }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
          setIsOpen(false);
          toast({ title: 'Project created' });
        }
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Delete this project?')) {
      deleteProject.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProjectsQueryKey() });
          toast({ title: 'Project deleted' });
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Manage project portfolio.</p>
        </div>
        <Button onClick={openNew} className="bg-primary rounded-none uppercase font-bold tracking-wide">
          <Plus size={18} className="mr-2" /> Add Project
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-none border-t-4 border-t-accent">
          <DialogHeader><DialogTitle className="font-display uppercase tracking-wide text-xl">{editingId ? 'Edit Project' : 'New Project'}</DialogTitle></DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Project Name</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="location" render={({ field }) => (
                  <FormItem><FormLabel>Location</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
                )} />
                <FormField control={form.control} name="category" render={({ field }) => (
                  <FormItem><FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl><SelectTrigger className="rounded-none"><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent className="rounded-none">
                        <SelectItem value="Residential">Residential</SelectItem>
                        <SelectItem value="Commercial">Commercial</SelectItem>
                        <SelectItem value="Institutional">Institutional</SelectItem>
                        <SelectItem value="Large Construction">Large Construction</SelectItem>
                      </SelectContent>
                    </Select><FormMessage/>
                  </FormItem>
                )} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="productsSupplied" render={({ field }) => (
                  <FormItem><FormLabel>Products Supplied</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
                )} />
                <FormField control={form.control} name="completionDate" render={({ field }) => (
                  <FormItem><FormLabel>Completion Date</FormLabel><FormControl><Input type="date" className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="imageUrl" render={({ field }) => (
                <FormItem><FormLabel>Image URL</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea className="rounded-none h-24" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <Button type="submit" disabled={createProject.isPending || updateProject.isPending} className="w-full rounded-none bg-primary uppercase font-bold tracking-widest">
                Save Project
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Table omitted for brevity but similar to Products */}
      <div className="bg-card border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground font-bold uppercase tracking-wider text-xs border-b border-border">
              <tr>
                <th className="px-6 py-3">Details</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {projects?.map(proj => (
                <tr key={proj.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary">{proj.name}</div>
                    <div className="text-xs text-muted-foreground">{proj.location}</div>
                  </td>
                  <td className="px-6 py-4"><span className="bg-accent/10 text-accent px-2 py-1 text-xs font-bold uppercase">{proj.category}</span></td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon" className="rounded-none h-8 w-8" onClick={() => openEdit(proj)}><Edit size={14} /></Button>
                      <Button variant="outline" size="icon" className="rounded-none h-8 w-8 text-destructive hover:bg-destructive hover:text-white" onClick={() => handleDelete(proj.id)}><Trash2 size={14} /></Button>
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
