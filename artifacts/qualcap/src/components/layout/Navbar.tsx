import { Link, useLocation } from 'wouter';
import { Menu, X, HardHat } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useGetCompanyInfo } from '@workspace/api-client-react';
import TopBar from './TopBar';

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { data: company } = useGetCompanyInfo();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Why Precast', path: '/why-precast' },
    { name: 'Projects', path: '/projects' },
    { name: 'Quality', path: '/quality' },
    { name: 'Contact', path: '/contact' },
  ];

  const getWhatsAppLink = () => {
    if (!company?.whatsappNumber) return '#';
    const num = company.whatsappNumber.replace(/[^0-9]/g, '');
    const msg = encodeURIComponent("Hello Qualcap Beams & Blocks, I would like to request a quotation for your precast products. Please assist me.");
    return `https://wa.me/${num}?text=${msg}`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <TopBar />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-primary text-white p-2 flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
              <HardHat size={28} />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl leading-none text-primary uppercase tracking-tight">Qualcap</span>
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Beams & Blocks</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path}
                className={`px-4 py-2 text-sm font-semibold tracking-wide transition-colors uppercase ${
                  location === link.path 
                    ? 'text-accent' 
                    : 'text-primary hover:text-accent'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex">
            <a href={getWhatsAppLink()} target="_blank" rel="noreferrer">
              <Button className="bg-accent hover:bg-primary text-white font-bold uppercase tracking-wider rounded-none px-6">
                Request Quote
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-border absolute w-full left-0 shadow-lg pb-6">
          <nav className="flex flex-col px-4 pt-2">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path}
                onClick={() => setIsOpen(false)}
                className={`py-4 border-b border-border/50 text-sm font-bold uppercase tracking-wide ${
                  location === link.path ? 'text-accent' : 'text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-6">
              <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-accent hover:bg-primary text-white font-bold uppercase tracking-wider rounded-none h-12">
                  Request Quote via WhatsApp
                </Button>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
