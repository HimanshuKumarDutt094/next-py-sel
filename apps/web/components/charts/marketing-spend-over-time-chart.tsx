import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

interface MarketingSpendOverTimeProps { data: { month: string; total_spend: number | string }[] }

export function MarketingSpendOverTimeChart({ data }: MarketingSpendOverTimeProps) {
  // Normalize incoming data where total_spend may be a decimal string
  const normalizedData = data?.map((d) => ({
    ...d,
    total_spend:
      typeof d.total_spend === 'string' ? parseFloat(d.total_spend) : d.total_spend,
  })) ?? [];

  const chartConfig = { total_spend: { label: 'Total Spend', color: 'var(--chart-3)' } };

  const formatMonth = (v: string) =>
    new Date(v).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });

  const formatCurrencyCompact = (n: number) =>
    `$${n.toLocaleString('en-US', { notation: 'compact', maximumFractionDigits: 1 })}`;

  return (
    <Card className="col-span-2">
      <CardHeader><CardTitle>Marketing Spend Over Time</CardTitle></CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <LineChart data={normalizedData} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tickFormatter={(v) => formatMonth(v as string)}
            />
            <YAxis tickFormatter={(v) => formatCurrencyCompact(v as number)} width={56} />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  labelFormatter={(v) => formatMonth(v as string)}
                />
              }
            />
            <Line dataKey="total_spend" type="monotone" stroke="var(--color-total_spend)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
