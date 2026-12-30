import {
  BatteryCharging,
  Cctv,
  CreditCard,
  Printer,
  ShieldCheck,
  Smartphone,
  Volume2,
  Wifi,
  Wrench,
} from 'lucide-react';
import type { ServiceIconKey } from '../data/services';

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = 'w-5 h-5' }: ServiceIconProps) {
  const sw = 1.75;
  switch (icon) {
    case 'cctv':
      return <Cctv className={className} strokeWidth={sw} aria-hidden="true" />;
    case 'networking':
      return <Wifi className={className} strokeWidth={sw} aria-hidden="true" />;
    case 'security':
      return <ShieldCheck className={className} strokeWidth={sw} aria-hidden="true" />;
    case 'support':
      return <Wrench className={className} strokeWidth={sw} aria-hidden="true" />;
    case 'audio':
      return <Volume2 className={className} strokeWidth={sw} aria-hidden="true" />;
    case 'pos':
      return <CreditCard className={className} strokeWidth={sw} aria-hidden="true" />;
    case 'printing':
      return <Printer className={className} strokeWidth={sw} aria-hidden="true" />;
    case 'power':
      return <BatteryCharging className={className} strokeWidth={sw} aria-hidden="true" />;
    case 'accessories':
      return <Smartphone className={className} strokeWidth={sw} aria-hidden="true" />;
  }
}
