import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLocation } from 'wouter';
import { useGetCompanyInfo, useCreateQuoteRequest, useListProducts } from '@workspace/api-client-react';
import { MapPin, Phone, Mail, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const quoteSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
  email: z.string().email('Valid email is required').optional().or(z.literal('')),
  productInterest: z.string().optional(),
  message: z.string().min(10, 'Please provide details about your project requirements'),
});

export default function Contact() {
  const { data: company } = useGetCompanyInfo();
  const { data: products } = useListProducts();
  const createQuote = useCreateQuoteRequest();
  const { toast } = useToast();
  const [location] = useLocation();

  // Parse product from URL query string if present
  const searchParams = new URLSearchParams(window.location.search);
  const defaultProduct = searchParams.get('product') || '';

  const form = useForm<z.infer<typeof quoteSchema>>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      productInterest: defaultProduct,
      message: '',
    },
  });

  const onSubmit = (data: z.infer<typeof quoteSchema>) => {
    createQuote.mutate({ data }, {
      onSuccess: () => {
        toast({
          title: "Request Sent",
          description: "We have received your quotation request and will contact you shortly.",
        });
        form.reset();
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to send request. Please try again or use WhatsApp.",
          variant: "destructive"
        });
      }
    });
  };

  const getWhatsAppLink = () => {
    if (!company?.whatsappNumber) return '#';
    const num = company.whatsappNumber.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent("Hello Qualcap Beams & Blocks, I would like to request a quotation for your precast products. Please assist me.");
    return `https://wa.me/${num}?text=${msg}`;
  };

  return (
    <div className="bg-background min-h-screen pt-10 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary uppercase tracking-tight mb-4">
            Contact <span className="text-accent">Us</span>
          </h1>
          <div className="w-24 h-1.5 bg-accent mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Get in touch with our engineering sales team for quotations, technical support, and site visit requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-primary text-white p-8">
              <h3 className="text-xl font-display font-bold uppercase tracking-tight mb-8">Contact Information</h3>
              <ul className="space-y-8">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-wide text-sm mb-1">Headquarters</p>
                    <p className="text-secondary leading-snug">{company?.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-wide text-sm mb-1">Call Us</p>
                    <p className="text-secondary">{company?.whatsappNumber}</p>
                    {company?.secondaryPhone && <p className="text-secondary">{company.secondaryPhone}</p>}
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-accent" />
                  </div>
                  <div>
                    <p className="font-bold uppercase tracking-wide text-sm mb-1">Email</p>
                    <p className="text-secondary break-all">{company?.email}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-muted p-8 border border-border">
              <h3 className="text-xl font-display font-bold text-primary uppercase tracking-tight mb-4">Fastest Response</h3>
              <p className="text-sm text-muted-foreground mb-6">For immediate assistance during working hours, reach out to our sales team via WhatsApp.</p>
              <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="block">
                <Button className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold uppercase tracking-wider rounded-none h-14 flex items-center justify-center gap-2">
                  <MessageCircle size={20} />
                  Request on WhatsApp
                </Button>
              </a>
            </div>
          </div>

          {/* Form Form */}
          <div className="lg:col-span-2 bg-card border border-border p-8 lg:p-12">
            <h2 className="text-2xl font-display font-bold text-primary uppercase tracking-tight mb-2">Request a Quotation</h2>
            <p className="text-muted-foreground mb-8">Fill out the form below with your project details and we'll get back to you with an estimate.</p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-wide text-xs font-bold text-primary">Full Name / Company <span className="text-accent">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe Construction" className="rounded-none border-border bg-muted/50 h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-wide text-xs font-bold text-primary">Phone Number <span className="text-accent">*</span></FormLabel>
                        <FormControl>
                          <Input placeholder="07XX XXX XXX" className="rounded-none border-border bg-muted/50 h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-wide text-xs font-bold text-primary">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" type="email" className="rounded-none border-border bg-muted/50 h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="productInterest"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-wide text-xs font-bold text-primary">Product Interest</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-none border-border bg-muted/50 h-12">
                              <SelectValue placeholder="Select a product..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="rounded-none">
                            <SelectItem value="general">General Inquiry</SelectItem>
                            {products?.map(p => (
                              <SelectItem key={p.slug} value={p.slug}>{p.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase tracking-wide text-xs font-bold text-primary">Project Details <span className="text-accent">*</span></FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Please provide details such as location, required quantities, span lengths, or attach a link to drawings..." 
                          className="min-h-[150px] rounded-none border-border bg-muted/50 resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={createQuote.isPending}
                  className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider rounded-none h-14 px-10 w-full md:w-auto flex items-center gap-2"
                >
                  {createQuote.isPending ? "Sending..." : "Send Request"}
                  {!createQuote.isPending && <Send size={18} />}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
