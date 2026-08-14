import { useGetCompanyInfo } from '@workspace/api-client-react';
import { MessageCircle } from 'lucide-react';
import { useLocation } from 'wouter';

export default function FloatingWhatsApp() {
  const { data: company } = useGetCompanyInfo();
  const [location] = useLocation();

  if (!company?.whatsappNumber) return null;
  if (location.startsWith('/admin')) return null;

  const num = company.whatsappNumber.replace(/[^0-9]/g, '');
  const msg = encodeURIComponent("Hello Qualcap Beams & Blocks, I would like to request a quotation for your precast products. Please assist me.");
  const href = `https://wa.me/${num}?text=${msg}`;

  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform duration-300 hover:shadow-2xl flex items-center justify-center animate-in fade-in slide-in-from-bottom-8"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} />
      <span className="absolute -top-10 right-0 bg-white text-primary text-xs font-bold px-3 py-1 rounded shadow-sm opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Need a Quote?
      </span>
    </a>
  );
}
