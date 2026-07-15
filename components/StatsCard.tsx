import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
}

export default function StatsCard({ label, value, icon: Icon }: StatsCardProps) {
  return (
    <div className="bg-charcoal border border-grey-border/10 rounded-medium p-5 shadow-card hover:border-gold/30 transition-all duration-300 flex flex-col justify-between min-w-[180px] flex-1">
      <div className="flex items-center gap-2 text-white/50 mb-3">
        <Icon className="w-4 h-4 text-gold" />
        <span className="text-[11px] uppercase tracking-widest font-bold font-sans">
          {label}
        </span>
      </div>
      <span className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight leading-none">
        {value}
      </span>
    </div>
  );
}
