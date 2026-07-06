import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  icon: Icon,
  accent = "primary",
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  accent?: "primary" | "accent" | "destructive";
}) {
  return (
    <Card className="glass">
      <CardContent className="flex items-center gap-4 pt-6">
        <div
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-md",
            accent === "primary" && "bg-primary/10 text-primary",
            accent === "accent" && "bg-accent/10 text-accent",
            accent === "destructive" && "bg-destructive/10 text-destructive"
          )}
        >
          <Icon className="h-5.5 w-5.5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
