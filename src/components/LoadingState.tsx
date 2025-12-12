import { Brain, TrendingUp, Newspaper, LineChart } from "lucide-react";

export function LoadingState() {
  const steps = [
    { icon: TrendingUp, label: "Fetching market data...", delay: 0 },
    { icon: Newspaper, label: "Analyzing news sentiment...", delay: 0.5 },
    { icon: Brain, label: "Processing AI insights...", delay: 1 },
    { icon: LineChart, label: "Generating recommendations...", delay: 1.5 },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      {/* Animated brain icon */}
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
        <div className="relative p-6 rounded-full bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30">
          <Brain className="h-12 w-12 text-primary animate-pulse" />
        </div>
      </div>
      
      {/* Progress steps */}
      <div className="space-y-4 w-full max-w-sm">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div
              key={step.label}
              className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 border border-border/30 animate-slide-in-right"
              style={{ animationDelay: `${step.delay}s` }}
            >
              <div className="p-2 rounded-lg bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{step.label}</p>
                <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full skeleton-pulse"
                    style={{ 
                      width: '100%',
                      animationDelay: `${step.delay}s`
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <p className="mt-8 text-sm text-muted-foreground animate-pulse">
        MarketPulse AI is analyzing your request...
      </p>
    </div>
  );
}
