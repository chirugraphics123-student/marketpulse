import { Activity, Newspaper, MessageCircle, Globe } from "lucide-react";

interface PulseScore {
  label: string;
  value: number;
  change: number;
  icon: "activity" | "news" | "social" | "global";
}

interface PulseScoresProps {
  scores: PulseScore[];
}

const iconMap = {
  activity: Activity,
  news: Newspaper,
  social: MessageCircle,
  global: Globe,
};

export function PulseScores({ scores }: PulseScoresProps) {
  return (
    <div className="card-financial p-6">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Pulse Scores
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        {scores.map((score) => {
          const Icon = iconMap[score.icon];
          const isPositive = score.change >= 0;
          
          return (
            <div 
              key={score.label}
              className="p-4 rounded-lg bg-muted/30 border border-border/30 hover:border-primary/30 transition-all duration-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground uppercase">{score.label}</span>
              </div>
              
              <div className="flex items-end justify-between">
                <span className="font-mono text-2xl font-bold">{score.value}</span>
                <span className={`text-sm font-mono ${isPositive ? 'text-gain' : 'text-loss'}`}>
                  {isPositive ? '+' : ''}{score.change}%
                </span>
              </div>
              
              {/* Mini sparkline placeholder */}
              <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${isPositive ? 'bg-primary' : 'bg-destructive'}`}
                  style={{ width: `${Math.min(score.value, 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
