import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

interface ConversionFunnelProps { data: { step: string; count: number; sequence?: number }[] }

export function ConversionFunnelChart({ data }: ConversionFunnelProps) {
  const sorted = [...(data ?? [])].sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0));
  const chartConfig = { count: { label: 'Users', color: 'var(--chart-5)' } };
  return (
    <Card className="col-span-2">
      <CardHeader><CardTitle>Conversion Funnel</CardTitle></CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={sorted} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="step" tickLine={false} axisLine={false} tickMargin={10} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
