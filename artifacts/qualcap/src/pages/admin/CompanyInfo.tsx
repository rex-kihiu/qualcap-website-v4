import { useState } from 'react';
import { useLocation } from 'wouter';
import { useGetCompanyInfo, useUpdateCompanyInfo } from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { getGetCompanyInfoQueryKey } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Save } from 'lucide-react';
import { useEffect } from 'react';

const companySchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  established: z.string(),
  address: z.string().min(1),
  whatsappNumber: z.string().min(1),
  secondaryPhone: z.string(),
  email: z.string().email(),
  mission: z.string().min(1),
  vision: z.string().min(1),
  aboutStory: z.string().min(1),
  facebookUrl: z.string().url().or(z.literal('')).nullable(),
  instagramUrl: z.string().url().or(z.literal('')).nullable(),
  tiktokUrl: z.string().url().or(z.literal('')).nullable(),
  brochureUrl: z.string().url().or(z.literal('')).nullable(),
});

export default function AdminCompanyInfo() {
  const [, setLocation] = useLocation();
  const token = localStorage.getItem('qualcap_admin_key');
  const reqConfig = { request: { headers: { 'x-admin-key': token || '' } } };
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: company, isLoading, error } = useGetCompanyInfo();
  const updateCompanyInfo = useUpdateCompanyInfo(reqConfig);

  const form = useForm<z.infer<typeof companySchema>>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: '', slogan: '', established: '', address: '', whatsappNumber: '',
      secondaryPhone: '', email: '', mission: '', vision: '', aboutStory: '',
      facebookUrl: '', instagramUrl: '', tiktokUrl: '', brochureUrl: ''
    }
  });

  useEffect(() => {
    if (company) {
      form.reset({
        ...company,
        facebookUrl: company.facebookUrl || '',
        instagramUrl: company.instagramUrl || '',
        tiktokUrl: company.tiktokUrl || '',
        brochureUrl: company.brochureUrl || '',
      });
    }
  }, [company, form]);

  if (error && (error as any)?.status === 401) {
    localStorage.removeItem('qualcap_admin_key');
    setLocation('/admin/login');
    return null;
  }

  const onSubmit = (data: z.infer<typeof companySchema>) => {
    // Convert empty strings to null for optional URLs
    const payload = {
      ...data,
      facebookUrl: data.facebookUrl || null,
      instagramUrl: data.instagramUrl || null,
      tiktokUrl: data.tiktokUrl || null,
      brochureUrl: data.brochureUrl || null,
    };

    updateCompanyInfo.mutate({ data: payload }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCompanyInfoQueryKey() });
        toast({ title: 'Company information updated' });
      }
    });
  };

  if (isLoading) return <div className="animate-pulse h-96 bg-muted" />;

  return (
    <div className="space-y-6 max-w-4xl pb-12">
      <div>
        <h1 className="text-3xl font-display font-bold text-primary uppercase tracking-tight">Company Information</h1>
        <p className="text-muted-foreground">Update global site settings, contact details, and company profile.</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-card border border-border p-6 lg:p-8">
          
          <div className="space-y-4">
            <h3 className="font-display font-bold uppercase tracking-wide text-lg border-b border-border pb-2">Basic Info</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="established" render={({ field }) => (
                <FormItem><FormLabel>Established Year</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
            </div>
            <FormField control={form.control} name="slogan" render={({ field }) => (
              <FormItem><FormLabel>Slogan</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
            )} />
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-bold uppercase tracking-wide text-lg border-b border-border pb-2">Contact Details</h3>
            <FormField control={form.control} name="address" render={({ field }) => (
              <FormItem><FormLabel>Physical Address</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
            )} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField control={form.control} name="whatsappNumber" render={({ field }) => (
                <FormItem><FormLabel>WhatsApp Number</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="secondaryPhone" render={({ field }) => (
                <FormItem><FormLabel>Secondary Phone</FormLabel><FormControl><Input className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" className="rounded-none" {...field}/></FormControl><FormMessage/></FormItem>
              )} />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-bold uppercase tracking-wide text-lg border-b border-border pb-2">About Page Content</h3>
            <FormField control={form.control} name="mission" render={({ field }) => (
              <FormItem><FormLabel>Mission Statement</FormLabel><FormControl><Textarea className="rounded-none h-20" {...field}/></FormControl><FormMessage/></FormItem>
            )} />
            <FormField control={form.control} name="vision" render={({ field }) => (
              <FormItem><FormLabel>Vision Statement</FormLabel><FormControl><Textarea className="rounded-none h-20" {...field}/></FormControl><FormMessage/></FormItem>
            )} />
            <FormField control={form.control} name="aboutStory" render={({ field }) => (
              <FormItem><FormLabel>About Story</FormLabel><FormControl><Textarea className="rounded-none h-40" {...field}/></FormControl><FormMessage/></FormItem>
            )} />
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-bold uppercase tracking-wide text-lg border-b border-border pb-2">Links & Assets</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FormField control={form.control} name="facebookUrl" render={({ field }) => (
                <FormItem><FormLabel>Facebook URL</FormLabel><FormControl><Input className="rounded-none" {...field} value={field.value || ''}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="instagramUrl" render={({ field }) => (
                <FormItem><FormLabel>Instagram URL</FormLabel><FormControl><Input className="rounded-none" {...field} value={field.value || ''}/></FormControl><FormMessage/></FormItem>
              )} />
              <FormField control={form.control} name="tiktokUrl" render={({ field }) => (
                <FormItem><FormLabel>TikTok URL</FormLabel><FormControl><Input className="rounded-none" {...field} value={field.value || ''}/></FormControl><FormMessage/></FormItem>
              )} />
            </div>
            <FormField control={form.control} name="brochureUrl" render={({ field }) => (
              <FormItem><FormLabel>Company Profile PDF URL</FormLabel><FormControl><Input className="rounded-none" {...field} value={field.value || ''} placeholder="https://..."/></FormControl><FormMessage/></FormItem>
            )} />
          </div>

          <Button type="submit" disabled={updateCompanyInfo.isPending} className="w-full rounded-none bg-primary uppercase font-bold tracking-widest h-14">
            <Save size={18} className="mr-2" />
            {updateCompanyInfo.isPending ? 'Saving...' : 'Save Changes'}
          </Button>
        </form>
      </Form>
    </div>
  );
}
