import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { 
  useListProducts, 
  useCreateProduct, 
  useUpdateProduct, 
  useDeleteProduct 
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { getListProductsQueryKey } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const productSchema = z.object({
  name: z.string().min(1, 'Required'),
  slug: z.string().min(1, 'Required').regex(/^[a-z0-9-]+$/, 'Lowercase alphanumeric and dashes only'),
  description: z.string().min(1, 'Required'),
  applications: z.string().min(1, 'Required'),
  benefits: z.string().min(1, 'Required'),
  technicalInfo: z.string().min(1, 'Required'),
  installationInfo: z.string().min(1, 'Required'),
  imageUrl: z.string().url('Must be a valid URL'),
});

export default function AdminProducts() {
  const [, setLocation] = useLocation();
  const token = localStorage.getItem('qualcap_admin_key');
  const reqConfig = { request: { headers: { 'x-admin-key': token || '' } } };
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: products, isLoading, error } = useListProducts();
  const createProduct = useCreateProduct(reqConfig);
  const updateProduct = useUpdateProduct(reqConfig);
  const deleteProduct = useDeleteProduct(reqConfig);

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const form = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '', slug: '', description: '', applications: '', benefits: '',
      technicalInfo: '', installationInfo: '', imageUrl: ''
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
      name: '', slug: '', description: '', applications: '', benefits: '',
      technicalInfo: '', installationInfo: '', imageUrl: ''
    });
    setIsOpen(true);
  };

  const openEdit = (prod: any) => {
    setEditingId(prod.id);
    form.reset(prod);
    setIsOpen(true);
  };

  const onSubmit = (data: z.infer<typeof productSchema>) => {
    if (editingId) {
      updateProduct.mutate({ id: editingId, data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
          setIsOpen(false);
          toast({ title: 'Product updated' });
        }
      });
    } else {
      createProduct.mutate({ data }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
          setIsOpen(false);
          toast({ title: 'Product created' });
        }
      });
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
          toast({ title: 'Product deleted' });
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Products</h1>
          <p className="text-muted-foreground">Manage your product catalog.</p>
        </div>
        <Button onClick={openNew} className="bg-primary rounded-none uppercase font-bold tracking-wide">
          <Plus size={18} className="mr-2" /> Add Product
        </Button>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-none border-t-4 border-t-accent">
          <DialogHeader>
            <DialogTitle className="font-display uppercase tracking-wide text-xl">
              {editingId ? 'Edit Product' : 'New Product'}
            </DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Name</FormLabel><FormControl><Input className="rounded-none" {...field} onChange={e => {
                    field.onChange(e);
                    if (!editingId && !form.getValues('slug')) {
                      form.setValue('slug', e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
                    }
                  }}/></FormControl><FormMessage/></FormItem>
                )} />
                <FormField control={form.control} name="slug" render={({ field }) => (
                  <FormItem><FormLabel>Slug</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="imageUrl" render={({ field }) => (
                <FormItem><FormLabel>Image URL</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea className="rounded-none h-24" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="applications" render={({ field }) => (
                  <FormItem><FormLabel>Applications (bullet points)</FormLabel><FormControl><Textarea className="rounded-none h-32" {...field} placeholder="- Application 1&#10;- Application 2"/></FormControl><FormMessage/></FormItem>
                )} />
                <FormField control={form.control} name="benefits" render={({ field }) => (
                  <FormItem><FormLabel>Benefits (bullet points)</FormLabel><FormControl><Textarea className="rounded-none h-32" {...field} placeholder="- Benefit 1&#10;- Benefit 2"/></FormControl><FormMessage/></FormItem>
                )} />
              </div>
              <FormField control={form.control} name="technicalInfo" render={({ field }) => (
                <FormItem><FormLabel>Technical Info</FormLabel><FormControl><Textarea className="rounded-none h-32" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="installationInfo" render={({ field }) => (
                <FormItem><FormLabel>Installation Info</FormLabel><FormControl><Textarea className="rounded-none h-32" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              
              <Button type="submit" disabled={createProduct.isPending || updateProduct.isPending} className="w-full rounded-none bg-primary uppercase font-bold tracking-widest">
                Save Product
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {isLoading ? (
        <div className="h-64 bg-muted animate-pulse" />
      ) : (
        <div className="bg-card border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground font-bold uppercase tracking-wider text-xs border-b border-border">
              <tr>
                <th className="px-6 py-3">Image</th>
                <th className="px-6 py-3">Name & Slug</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {products?.map(prod => (
                <tr key={prod.id} className="hover:bg-muted/50">
                  <td className="px-6 py-4 w-24">
                    <img src={prod.imageUrl} alt={prod.name} className="w-16 h-12 object-cover border border-border" />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-primary">{prod.name}</div>
                    <div className="text-xs text-muted-foreground font-mono">{prod.slug}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" size="icon" className="rounded-none h-8 w-8" onClick={() => openEdit(prod)}>
                        <Edit size={14} />
                      </Button>
                      <Button variant="outline" size="icon" className="rounded-none h-8 w-8 text-destructive hover:bg-destructive hover:text-white" onClick={() => handleDelete(prod.id)}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
