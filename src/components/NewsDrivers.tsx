import { ExternalLink, TrendingUp, TrendingDown, Clock } from "lucide-react";

interface NewsItem {
  headline: string;
  source: string;
  time: string;
  sentiment: "positive" | "negative" | "neutral";
  impact: "high" | "medium" | "low";
}

interface NewsDriversProps {
  news: NewsItem[];
}

export function NewsDrivers({ news }: NewsDriversProps) {
  const getSentimentIcon = (sentiment: string) => {
    if (sentiment === "positive") return <TrendingUp className="h-4 w-4 text-primary" />;
    if (sentiment === "negative") return <TrendingDown className="h-4 w-4 text-destructive" />;
    return null;
  };
  
  const getImpactBadge = (impact: string) => {
    const colors = {
      high: "bg-destructive/20 text-destructive border-destructive/30",
      medium: "bg-warning/20 text-warning border-warning/30",
      low: "bg-muted text-muted-foreground border-border",
    };
    return colors[impact as keyof typeof colors];
  };

  return (
    <div className="card-financial p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Top News Drivers
        </h3>
        <span className="text-xs text-muted-foreground">
          {news.length} headlines analyzed
        </span>
      </div>
      
      <div className="space-y-1 max-h-80 overflow-y-auto scrollbar-thin">
        {news.map((item, index) => (
          <div 
            key={index}
            className="news-item group cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">
                {getSentimentIcon(item.sentiment)}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {item.headline}
                </p>
                
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-muted-foreground">{item.source}</span>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {item.time}
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getImpactBadge(item.impact)}`}>
                    {item.impact}
                  </span>
                </div>
              </div>
              
              <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
