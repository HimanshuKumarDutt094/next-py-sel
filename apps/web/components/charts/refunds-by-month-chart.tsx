import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

interface RefundsByMonthProps { data: { month: string; total: number }[] }

export function RefundsByMonthChart({ data }: RefundsByMonthProps) {
  const chartConfig = { total: { label: 'Refunds', color: 'var(--chart-3)' } };
  // Compute a padded Y domain to avoid clipping peaks and increase tick density
  const values = (data ?? []).map((d) => d.total);
  let domainMin: number | undefined;
  let domainMax: number | undefined;
  if (values.length > 0) {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = Math.max(max - min, Math.max(Math.abs(max), 1));
    const pad = range * 0.1; // 10% padding
    domainMin = min - pad;
    domainMax = max + pad;
  }
  return (
    <Card>
      <CardHeader><CardTitle>Refunds by Month</CardTitle></CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <LineChart data={data} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={10} tickFormatter={(v) => new Date(v).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })} />
            {domainMin !== undefined && domainMax !== undefined ? (
              <YAxis domain={[domainMin, domainMax]} tickCount={6} />
            ) : (
              <YAxis tickCount={6} />
            )}
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="total" type="monotone" stroke="var(--color-total)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
