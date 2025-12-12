import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ProbabilityGaugeProps {
  probability: number; // -100 to 100
  label: string;
}

export function ProbabilityGauge({ probability, label }: ProbabilityGaugeProps) {
  const isPositive = probability > 0;
  const isNeutral = probability === 0;
  const absValue = Math.abs(probability);
  
  const getColor = () => {
    if (isNeutral) return "neutral";
    return isPositive ? "gain" : "loss";
  };
  
  const getIcon = () => {
    if (isNeutral) return Minus;
    return isPositive ? TrendingUp : TrendingDown;
  };
  
  const Icon = getIcon();
  const color = getColor();
  
  const gradientStyle = isPositive 
    ? "from-primary/20 to-transparent" 
    : "from-destructive/20 to-transparent";
  
  return (
    <div className="card-financial p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {label}
        </h3>
        <div className={`p-2 rounded-lg ${isPositive ? 'bg-primary/10' : isNeutral ? 'bg-muted' : 'bg-destructive/10'}`}>
          <Icon className={`h-5 w-5 ${isPositive ? 'text-primary' : isNeutral ? 'text-muted-foreground' : 'text-destructive'}`} />
        </div>
      </div>
      
      <div className="relative">
        {/* Main value */}
        <div className={`font-mono text-5xl font-bold ${isPositive ? 'text-gain' : isNeutral ? 'text-muted-foreground' : 'text-loss'}`}>
          {isPositive && "+"}{probability}%
        </div>
        
        {/* Confidence bar */}
        <div className="mt-4 h-2 bg-muted/50 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-1000 ease-out ${isPositive ? 'bg-primary' : isNeutral ? 'bg-muted-foreground' : 'bg-destructive'}`}
            style={{ width: `${absValue}%` }}
          />
        </div>
        
        {/* Labels */}
        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>Bearish</span>
          <span>Neutral</span>
          <span>Bullish</span>
        </div>
      </div>
      
      {/* Glow effect */}
      <div 
        className={`absolute inset-0 rounded-xl bg-gradient-to-br ${gradientStyle} opacity-50 pointer-events-none`}
      />
    </div>
  );
}
