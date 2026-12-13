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
  switch (icon) {
    case 'cctv':
      return <Cctv className={className} aria-hidden="true" />;
    case 'networking':
      return <Wifi className={className} aria-hidden="true" />;
    case 'security':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'support':
      return <Wrench className={className} aria-hidden="true" />;
    case 'audio':
      return <Volume2 className={className} aria-hidden="true" />;
    case 'pos':
      return <CreditCard className={className} aria-hidden="true" />;
    case 'printing':
      return <Printer className={className} aria-hidden="true" />;
    case 'power':
      return <BatteryCharging className={className} aria-hidden="true" />;
    case 'accessories':
      return <Smartphone className={className} aria-hidden="true" />;
  }
}
