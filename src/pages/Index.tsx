import { useState } from "react";
import { Activity, Brain, BarChart3 } from "lucide-react";
import { StockSearchBar } from "@/components/StockSearchBar";
import { LoadingState } from "@/components/LoadingState";
import { StockHeader } from "@/components/StockHeader";
import { StockChart } from "@/components/StockChart";
import { ProbabilityGauge } from "@/components/ProbabilityGauge";
import { ActionableAdvice } from "@/components/ActionableAdvice";
import { PulseScores } from "@/components/PulseScores";
import { NewsDrivers } from "@/components/NewsDrivers";
import { RealTimeAlerts } from "@/components/RealTimeAlerts";

// Mock data - would come from API
const mockStockData = {
  ticker: "AAPL",
  name: "Apple Inc.",
  sector: "Technology",
  marketCap: "$2.89T",
  employees: "164,000",
  currentPrice: 178.72,
  priceChange: 3.45,
  percentChange: 1.97,
  probability: 72,
  chartData: [
    { date: "Mon", price: 172.50 },
    { date: "Tue", price: 174.20 },
    { date: "Wed", price: 173.80 },
    { date: "Thu", price: 176.45 },
    { date: "Fri", price: 178.72 },
  ],
  advice: [
    {
      type: "conservative" as const,
      action: "Hold Current Position",
      reasoning: "Strong fundamentals support maintaining existing holdings. Wait for clearer market signals before new entries.",
    },
    {
      type: "moderate" as const,
      action: "Buy on Dips",
      reasoning: "Consider accumulating on 3-5% pullbacks. Set stop-loss at $165 support level.",
    },
    {
      type: "aggressive" as const,
      action: "Add to Position",
      reasoning: "Momentum indicators favor continued upside. Consider call options for leveraged exposure.",
    },
  ],
  pulseScores: [
    { label: "Sentiment", value: 78, change: 5.2, icon: "activity" as const },
    { label: "News Volume", value: 156, change: 12.3, icon: "news" as const },
    { label: "Social Buzz", value: 89, change: -2.1, icon: "social" as const },
    { label: "Global Impact", value: 65, change: 8.7, icon: "global" as const },
  ],
  news: [
    {
      headline: "Apple announces record-breaking iPhone 16 pre-orders, exceeding analyst expectations",
      source: "Bloomberg",
      time: "2h ago",
      sentiment: "positive" as const,
      impact: "high" as const,
    },
    {
      headline: "Warren Buffett's Berkshire reduces Apple stake amid portfolio rebalancing",
      source: "Reuters",
      time: "4h ago",
      sentiment: "negative" as const,
      impact: "medium" as const,
    },
    {
      headline: "Apple Vision Pro sales gain momentum in enterprise market",
      source: "TechCrunch",
      time: "6h ago",
      sentiment: "positive" as const,
      impact: "medium" as const,
    },
    {
      headline: "New AI features in iOS 18 receiving positive user feedback",
      source: "The Verge",
      time: "8h ago",
      sentiment: "positive" as const,
      impact: "low" as const,
    },
  ],
  alerts: [
    {
      id: "1",
      type: "critical" as const,
      message: "Unusual options activity detected - 2x normal volume",
      time: "Just now",
    },
    {
      id: "2",
      type: "warning" as const,
      message: "RSI approaching overbought territory (68)",
      time: "15 min ago",
    },
    {
      id: "3",
      type: "info" as const,
      message: "Earnings call scheduled for next Thursday",
      time: "1h ago",
    },
  ],
};

export default function Index() {
  const [searchedStock, setSearchedStock] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [stockData, setStockData] = useState<typeof mockStockData | null>(null);

  const handleSearch = async (ticker: string) => {
    setIsLoading(true);
    setSearchedStock(ticker);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 3000));
    
    setStockData({
      ...mockStockData,
      ticker: ticker,
    });
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 border border-primary/30">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">MarketPulse AI</h1>
                <p className="text-xs text-muted-foreground">Financial News Analysis</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <Brain className="h-4 w-4 text-primary" />
                <span>Powered by AI</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-xs font-medium text-primary">Markets Open</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">
              AI-Powered Stock Analysis
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Get real-time news sentiment, probabilistic predictions, and actionable insights powered by advanced AI models.
            </p>
          </div>
          
          <StockSearchBar onSearch={handleSearch} isLoading={isLoading} />
        </section>

        {/* Loading State */}
        {isLoading && <LoadingState />}

        {/* Results */}
        {!isLoading && stockData && (
          <div className="animate-fade-in">
            <StockHeader
              ticker={stockData.ticker}
              name={stockData.name}
              sector={stockData.sector}
              marketCap={stockData.marketCap}
              employees={stockData.employees}
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              {/* Chart - takes 2 columns */}
              <div className="lg:col-span-2">
                <StockChart
                  data={stockData.chartData}
                  ticker={stockData.ticker}
                  currentPrice={stockData.currentPrice}
                  priceChange={stockData.priceChange}
                  percentChange={stockData.percentChange}
                />
              </div>
              
              {/* Probability Gauge */}
              <div>
                <ProbabilityGauge
                  probability={stockData.probability}
                  label="Probabilistic Estimation"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <ActionableAdvice
                advice={stockData.advice}
                riskLevel="medium"
              />
              <PulseScores scores={stockData.pulseScores} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <NewsDrivers news={stockData.news} />
              <RealTimeAlerts alerts={stockData.alerts} />
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !stockData && (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="p-6 rounded-full bg-muted/30 border border-border/50 mb-6">
              <BarChart3 className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Stock Selected</h3>
            <p className="text-muted-foreground max-w-sm">
              Search for a stock ticker above to get AI-powered analysis, news sentiment, and actionable investment insights.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            MarketPulse AI provides AI-generated insights for informational purposes only. 
            Not financial advice. Always consult a qualified advisor.
          </p>
        </div>
      </footer>
    </div>
  );
}
