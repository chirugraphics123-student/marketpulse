import { Building2, Globe, Users, TrendingUp } from "lucide-react";

interface StockHeaderProps {
  ticker: string;
  name: string;
  sector: string;
  marketCap: string;
  employees: string;
}

export function StockHeader({ ticker, name, sector, marketCap, employees }: StockHeaderProps) {
  return (
    <div className="card-financial p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30 flex items-center justify-center">
            <span className="font-mono text-xl font-bold text-primary">{ticker.slice(0, 2)}</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">{name}</h1>
              <span className="score-badge">{ticker}</span>
            </div>
            <p className="text-muted-foreground mt-1">{sector}</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/30">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Cap:</span>
            <span className="font-mono font-medium">{marketCap}</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/30">
            <Users className="h-4 w-4 text-accent" />
            <span className="text-muted-foreground">Employees:</span>
            <span className="font-mono font-medium">{employees}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
