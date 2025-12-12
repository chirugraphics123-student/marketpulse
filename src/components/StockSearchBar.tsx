import { useState } from "react";
import { Search, TrendingUp, Loader2 } from "lucide-react";

interface StockSearchBarProps {
  onSearch: (ticker: string) => void;
  isLoading?: boolean;
}

export function StockSearchBar({ onSearch, isLoading }: StockSearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim().toUpperCase());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="search-glow relative flex items-center gap-3 rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm px-4 py-3 transition-all duration-300 hover:border-primary/30">
        <div className="flex items-center gap-2 text-muted-foreground">
          <TrendingUp className="h-5 w-5 text-primary" />
          <span className="hidden sm:block text-sm font-medium">SEARCH</span>
        </div>
        
        <div className="h-6 w-px bg-border/50" />
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter stock ticker or company name (e.g., AAPL, Tesla)"
          className="flex-1 bg-transparent font-mono text-foreground placeholder:text-muted-foreground/50 focus:outline-none text-sm sm:text-base"
          disabled={isLoading}
        />
        
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 hover:border-primary/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </button>
      </div>
      
      <div className="flex items-center justify-center gap-2 mt-3 text-xs text-muted-foreground">
        <span>Popular:</span>
        {["AAPL", "TSLA", "NVDA", "MSFT"].map((ticker) => (
          <button
            key={ticker}
            type="button"
            onClick={() => {
              setQuery(ticker);
              onSearch(ticker);
            }}
            className="px-2 py-1 rounded-md bg-muted/50 hover:bg-muted hover:text-primary transition-colors font-mono"
          >
            {ticker}
          </button>
        ))}
      </div>
    </form>
  );
}
