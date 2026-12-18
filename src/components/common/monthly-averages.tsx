import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from "@/utils/format";

export interface MonthlyAverage {
  month: string; // YYYY-MM
  label: string;
  average: number;
  min: number;
  max: number;
  days: number;
}

/** Group daily points into calendar-month averages, newest month first. */
export function monthlyAverages(
  points: { date: string; perEgg: number }[],
  limit = 12,
): MonthlyAverage[] {
  const byMonth = new Map<string, number[]>();
  for (const point of points) {
    if (!point.date || !(point.perEgg > 0)) continue;
    const month = point.date.slice(0, 7);
    const list = byMonth.get(month) ?? [];
    list.push(point.perEgg);
    byMonth.set(month, list);
  }
  return [...byMonth.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, limit)
    .map(([month, values]) => ({
      month,
      label: new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric" }).format(
        new Date(`${month}-01T00:00:00Z`),
      ),
      average: values.reduce((a, b) => a + b, 0) / values.length,
      min: Math.min(...values),
      max: Math.max(...values),
      days: values.length,
    }));
}

export function MonthlyAveragesCard({
  points,
  title = "Monthly average egg rate",
}: {
  points: { date: string; perEgg: number }[];
  title?: string;
}) {
  const rows = monthlyAverages(points);
  if (rows.length === 0) return null;
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Month</th>
                <th className="py-2 pr-3 text-right font-semibold">Average</th>
                <th className="py-2 pr-3 text-right font-semibold">Low</th>
                <th className="py-2 pr-3 text-right font-semibold">High</th>
                <th className="py-2 text-right font-semibold">Days</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.month} className="border-b last:border-0">
                  <td className="py-2.5 pr-3 font-medium">{row.label}</td>
                  <td className="py-2.5 pr-3 text-right tabular-nums">{formatPrice(row.average)}</td>
                  <td className="py-2.5 pr-3 text-right tabular-nums">{formatPrice(row.min)}</td>
                  <td className="py-2.5 pr-3 text-right tabular-nums">{formatPrice(row.max)}</td>
                  <td className="py-2.5 text-right tabular-nums">{row.days}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Averages are calculated from declared daily rates. Source: NECC suggested rates and
          tracked local markets.
        </p>
      </CardContent>
    </Card>
  );
}
