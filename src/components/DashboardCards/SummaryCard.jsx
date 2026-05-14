import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function SummaryCard({ title, value, icon: Icon, description, trend, trendValue, className }) {
  return (
    <Card className={cn("overflow-hidden transition-all duration-300 hover:shadow-md border-border/50 bg-card/50 backdrop-blur-sm", className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between space-y-0 pb-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="p-2 bg-primary/10 rounded-full">
            <Icon className="h-4 w-4 text-primary" />
          </div>
        </div>
        <div className="flex flex-col gap-1 mt-2">
          <div className="text-3xl font-bold tracking-tight">{value}</div>
          {(description || trend) && (
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              {trend === 'up' && <span className="text-emerald-500 font-medium">+{trendValue}%</span>}
              {trend === 'down' && <span className="text-rose-500 font-medium">-{trendValue}%</span>}
              {description}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
