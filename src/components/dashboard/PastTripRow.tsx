import { Clock } from "lucide-react";

interface PastTripRowProps {
  destination: string;
  dates: string;
  duration: string;
}

export function PastTripRow({ destination, dates, duration }: PastTripRowProps) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/40 transition-colors">
      <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center flex-shrink-0">
        <Clock className="w-5 h-5 text-on-surface-variant" />
      </div>
      <div className="flex-1">
        <div className="font-display font-semibold text-sm text-on-surface">
          {destination}
        </div>
        <div className="text-caption text-on-surface-variant">
          {dates} · {duration}
        </div>
      </div>
    </div>
  );
}
