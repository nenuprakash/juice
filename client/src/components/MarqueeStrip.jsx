import { Sparkles, Snowflake, Recycle, Sun, ShieldCheck, Droplet } from 'lucide-react';

const ITEMS = [
  { icon: Sparkles, label: 'RAW LIVING ENZYMES' },
  { icon: Snowflake, label: 'PRESSED AT 4°C' },
  { icon: Recycle, label: 'REUSABLE GLASS BOTTLES' },
  { icon: Sun, label: 'LOCAL ORGANIC FARMS' },
  { icon: ShieldCheck, label: 'HPP-FREE & UNPASTEURIZED' },
  { icon: Droplet, label: 'ZERO WATER DILUTION' }
];

export default function MarqueeStrip() {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <span key={idx} className="marquee-item">
              <Icon size={15} /> {item.label}
            </span>
          );
        })}
      </div>
    </div>
  );
}
