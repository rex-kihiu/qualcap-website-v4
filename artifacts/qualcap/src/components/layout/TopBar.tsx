import { useGetCompanyInfo } from '@workspace/api-client-react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function TopBar() {
  const { data: company } = useGetCompanyInfo();

  if (!company) return null;

  return (
    <div className="hidden md:flex bg-primary text-primary-foreground text-xs py-2 px-6 justify-between items-center">
      <div className="flex items-center space-x-6 opacity-90">
        <span className="flex items-center gap-2">
          <Phone size={14} className="text-accent" />
          {company.whatsappNumber} {company.secondaryPhone && `| ${company.secondaryPhone}`}
        </span>
        <span className="flex items-center gap-2">
          <Mail size={14} className="text-accent" />
          {company.email}
        </span>
      </div>
      <div className="flex items-center gap-2 opacity-90">
        <MapPin size={14} className="text-accent" />
        {company.address}
      </div>
    </div>
  );
}
