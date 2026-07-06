import { Download, FileText } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

export default async function DownloadsPage() {
  const session = await auth();
  const userId = (session!.user as any).id as string;

  const [releases, history] = await Promise.all([
    prisma.release.findMany({ orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.download.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
  ]);

  const latest = releases.find((r) => r.isLatest) ?? releases[0];
  const older = releases.filter((r) => r.id !== latest?.id);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Downloads</h1>
        <p className="text-muted-foreground">Grab the latest build and review your download history.</p>
      </div>

      {latest && (
        <Card className="glass border-primary/40">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Latest Release — v{latest.version}</CardTitle>
            <Badge>Latest</Badge>
          </CardHeader>
          <CardContent>
            <p className="mb-4 whitespace-pre-line text-sm text-muted-foreground">{latest.patchNotes}</p>
            <Button asChild>
              <a href={latest.fileUrl}>
                <Download className="h-4 w-4" /> Download v{latest.version}
                {latest.fileSizeMb ? ` (${latest.fileSizeMb} MB)` : ""}
              </a>
            </Button>
          </CardContent>
        </Card>
      )}

      <Card className="glass">
        <CardHeader>
          <CardTitle>Older Versions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {older.length === 0 && <p className="text-sm text-muted-foreground">No older versions available.</p>}
          {older.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-md border border-border/40 p-3">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">v{r.version}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</p>
                </div>
              </div>
              <Button size="sm" variant="outline" asChild>
                <a href={r.fileUrl}>Download</a>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader>
          <CardTitle>Your Download History</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <p className="text-sm text-muted-foreground">You haven't downloaded anything yet.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground">
                <tr>
                  <th className="pb-2 font-normal">Date</th>
                  <th className="pb-2 font-normal">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id} className="border-t border-border/40">
                    <td className="py-2">{formatDate(h.createdAt)}</td>
                    <td className="py-2 text-muted-foreground">{h.ipAddress ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
