import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

interface SupplierPerformanceProps { data: { supplier: string; avg_score: number }[] }

export function SupplierPerformanceChart({ data }: SupplierPerformanceProps) {
  const chartConfig = { avg_score: { label: 'Score', color: 'var(--chart-3)' } };
  return (
    <Card>
      <CardHeader><CardTitle>Supplier Performance</CardTitle></CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={data} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="supplier" tickLine={false} axisLine={false} tickMargin={10} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="avg_score" fill="var(--color-avg_score)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
