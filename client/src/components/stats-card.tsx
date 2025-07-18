import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  variant?: "primary" | "secondary" | "accent" | "success" | "warning";
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function StatsCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  variant = "primary", 
  trend 
}: StatsCardProps) {
  const variantClasses = {
    primary: "border-l-primary",
    secondary: "border-l-secondary",
    accent: "border-l-accent",
    success: "border-l-success",
    warning: "border-l-warning",
  };

  const iconBgClasses = {
    primary: "bg-primary/20",
    secondary: "bg-secondary/20",
    accent: "bg-accent/20",
    success: "bg-success/20",
    warning: "bg-warning/20",
  };

  const iconColorClasses = {
    primary: "text-primary",
    secondary: "text-secondary",
    accent: "text-accent",
    success: "text-success",
    warning: "text-warning",
  };

  return (
    <Card className={`stats-card ${variantClasses[variant]}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-neutral mb-2">{value}</div>
            <div className="text-sm text-gray-600">{subtitle}</div>
          </div>
          <div className={`w-12 h-12 ${iconBgClasses[variant]} rounded-lg flex items-center justify-center`}>
            <Icon className={`${iconColorClasses[variant]} text-xl`} />
          </div>
        </div>
        {trend && (
          <div className={`mt-4 text-sm ${trend.isPositive ? 'text-success' : 'text-destructive'}`}>
            <span className="font-medium">{trend.value}</span>
            <span className="ml-1">{trend.isPositive ? '↗' : '↘'}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
