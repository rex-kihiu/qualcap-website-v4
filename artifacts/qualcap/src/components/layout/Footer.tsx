import { Link } from 'wouter';
import { useGetCompanyInfo } from '@workspace/api-client-react';
import { MapPin, Phone, Mail, ChevronRight, HardHat } from 'lucide-react';
import { SiFacebook, SiInstagram, SiTiktok } from 'react-icons/si';

export default function Footer() {
  const { data: company } = useGetCompanyInfo();

  if (!company) return null;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t-[8px] border-accent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="bg-accent text-white p-2 inline-flex items-center justify-center">
                <HardHat size={28} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-2xl leading-none text-white uppercase tracking-tight">Qualcap</span>
                <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">Beams & Blocks</span>
              </div>
            </Link>
            <p className="text-secondary-foreground text-sm leading-relaxed max-w-xs text-muted">
              {company.slogan || "Building the Future with Quality Precast Solutions"}
            </p>
            <div className="flex gap-4">
              {company.facebookUrl && (
                <a href={company.facebookUrl} target="_blank" rel="noreferrer" className="bg-white/10 p-2 hover:bg-accent transition-colors text-white">
                  <SiFacebook size={18} />
                </a>
              )}
              {company.instagramUrl && (
                <a href={company.instagramUrl} target="_blank" rel="noreferrer" className="bg-white/10 p-2 hover:bg-accent transition-colors text-white">
                  <SiInstagram size={18} />
                </a>
              )}
              {company.tiktokUrl && (
                <a href={company.tiktokUrl} target="_blank" rel="noreferrer" className="bg-white/10 p-2 hover:bg-accent transition-colors text-white">
                  <SiTiktok size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'About Us', path: '/about' },
                { name: 'Our Products', path: '/products' },
                { name: 'Why Precast?', path: '/why-precast' },
                { name: 'Projects', path: '/projects' },
                { name: 'Contact Us', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link href={link.path} className="text-muted hover:text-accent flex items-center gap-2 text-sm transition-colors group">
                    <ChevronRight size={14} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider text-white">Services</h4>
            <ul className="space-y-3">
              {[
                { name: 'Quotations', path: '/services' },
                { name: 'Nationwide Delivery', path: '/services' },
                { name: 'Installation Support', path: '/services' },
                { name: 'Site Visits', path: '/services' },
                { name: 'Quality Assurance', path: '/quality' },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link href={link.path} className="text-muted hover:text-accent flex items-center gap-2 text-sm transition-colors group">
                    <ChevronRight size={14} className="text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="group-hover:translate-x-1 transition-transform">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider text-white">Contact Us</h4>
            <ul className="space-y-4 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span className="leading-snug">{company.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href={`tel:${company.whatsappNumber}`} className="hover:text-white transition-colors">{company.whatsappNumber}</a>
                  {company.secondaryPhone && (
                    <a href={`tel:${company.secondaryPhone}`} className="hover:text-white transition-colors">{company.secondaryPhone}</a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-white transition-colors break-all">{company.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-secondary-foreground/60 gap-4">
          <p>&copy; {currentYear} {company.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/admin/login" className="hover:text-white transition-colors">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
