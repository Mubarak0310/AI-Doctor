import React from 'react';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { DiseasePredictionSeverity } from '@workspace/api-client-react/src/generated/api.schemas';
import { AlertTriangle, AlertCircle, Info, ShieldAlert } from 'lucide-react';

interface SeverityBadgeProps {
  severity: DiseasePredictionSeverity;
  className?: string;
}

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  const config = {
    [DiseasePredictionSeverity.low]: {
      label: 'Low Risk',
      color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      icon: Info
    },
    [DiseasePredictionSeverity.moderate]: {
      label: 'Moderate',
      color: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: AlertCircle
    },
    [DiseasePredictionSeverity.high]: {
      label: 'High Risk',
      color: 'bg-orange-100 text-orange-800 border-orange-200',
      icon: AlertTriangle
    },
    [DiseasePredictionSeverity.critical]: {
      label: 'Critical',
      color: 'bg-red-100 text-red-800 border-red-200',
      icon: ShieldAlert
    }
  };

  const current = config[severity] || config[DiseasePredictionSeverity.low];
  const Icon = current.icon;

  return (
    <Badge 
      variant="outline" 
      className={cn(
        "px-3 py-1 font-semibold uppercase tracking-wider text-xs flex items-center gap-1.5 shadow-sm",
        current.color,
        className
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {current.label}
    </Badge>
  );
}
