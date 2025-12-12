import { AlertCircle, Bell, Zap } from "lucide-react";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  message: string;
  time: string;
}

interface RealTimeAlertsProps {
  alerts: Alert[];
}

export function RealTimeAlerts({ alerts }: RealTimeAlertsProps) {
  const getAlertStyles = (type: string) => {
    switch (type) {
      case "critical":
        return {
          bg: "bg-destructive/10 border-destructive/30",
          icon: <Zap className="h-4 w-4 text-destructive" />,
          dot: "bg-destructive",
        };
      case "warning":
        return {
          bg: "bg-warning/10 border-warning/30",
          icon: <AlertCircle className="h-4 w-4 text-warning" />,
          dot: "bg-warning",
        };
      default:
        return {
          bg: "bg-accent/10 border-accent/30",
          icon: <Bell className="h-4 w-4 text-accent" />,
          dot: "bg-accent",
        };
    }
  };

  return (
    <div className="card-financial p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Real-Time Alerts
        </h3>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-xs text-primary">Live</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {alerts.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No active alerts
          </p>
        ) : (
          alerts.map((alert) => {
            const styles = getAlertStyles(alert.type);
            return (
              <div
                key={alert.id}
                className={`flex items-start gap-3 p-3 rounded-lg border ${styles.bg} ${alert.type === 'critical' ? 'pulse-alert' : ''}`}
              >
                {styles.icon}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-snug">{alert.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                </div>
                <span className={`h-2 w-2 rounded-full ${styles.dot} animate-pulse`} />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
