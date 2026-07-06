"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type ModuleItem = {
  id: string;
  name: string;
  description: string;
  category: string;
  version: string;
  updatedAt: string;
  isEnabled: boolean;
};

const categories = ["ALL", "COMBAT", "MISC", "UTILITY", "RENDER", "CLIENT", "BASE_FINDING"] as const;

export default function ModulesPage() {
  const [modules, setModules] = useState<ModuleItem[]>([]);
  const [filter, setFilter] = useState<(typeof categories)[number]>("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/modules")
      .then((res) => res.json())
      .then((data) => setModules(data.modules ?? []))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "ALL" ? modules : modules.filter((m) => m.category === filter);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Modules</h1>
        <p className="text-muted-foreground">Everything included with your current plan.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
              filter === c
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            {c.replace("_", " ")}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading modules...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <Card key={m.id} className="glass">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base">{m.name}</CardTitle>
                <Badge variant={m.isEnabled ? "success" : "secondary"}>
                  {m.isEnabled ? "Enabled" : "Disabled"}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="mb-3 text-sm text-muted-foreground">{m.description}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>v{m.version}</span>
                  <span>{new Date(m.updatedAt).toLocaleDateString("en-GB")}</span>
                </div>
              </CardContent>
            </Card>
          ))}
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground">No modules in this category yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
