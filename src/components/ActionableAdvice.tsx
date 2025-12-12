import { Shield, TrendingUp, Zap, AlertTriangle } from "lucide-react";

interface InvestorAdvice {
  type: "conservative" | "moderate" | "aggressive";
  action: string;
  reasoning: string;
}

interface ActionableAdviceProps {
  advice: InvestorAdvice[];
  riskLevel: "low" | "medium" | "high";
}

const investorIcons = {
  conservative: Shield,
  moderate: TrendingUp,
  aggressive: Zap,
};

const investorColors = {
  conservative: "text-accent",
  moderate: "text-warning",
  aggressive: "text-destructive",
};

const investorBgColors = {
  conservative: "bg-accent/10 border-accent/30",
  moderate: "bg-warning/10 border-warning/30",
  aggressive: "bg-destructive/10 border-destructive/30",
};

export function ActionableAdvice({ advice, riskLevel }: ActionableAdviceProps) {
  return (
    <div className="card-financial p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Actionable Advice
        </h3>
        <div className="flex items-center gap-2">
          <AlertTriangle className={`h-4 w-4 ${riskLevel === 'high' ? 'text-destructive' : riskLevel === 'medium' ? 'text-warning' : 'text-primary'}`} />
          <span className="text-xs font-medium uppercase">
            {riskLevel} Risk
          </span>
        </div>
      </div>
      
      <div className="space-y-4">
        {advice.map((item) => {
          const Icon = investorIcons[item.type];
          return (
            <div 
              key={item.type}
              className={`p-4 rounded-lg border ${investorBgColors[item.type]} transition-all duration-200 hover:scale-[1.01]`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`h-5 w-5 ${investorColors[item.type]}`} />
                <span className="font-medium capitalize">{item.type} Investor</span>
              </div>
              <p className="text-lg font-semibold mb-1">{item.action}</p>
              <p className="text-sm text-muted-foreground">{item.reasoning}</p>
            </div>
          );
        })}
      </div>
      
      <p className="mt-4 text-xs text-muted-foreground/70 italic">
        * This advice is AI-generated and should not be considered financial advice. Always consult with a qualified financial advisor.
      </p>
    </div>
  );
}
