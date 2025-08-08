import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

interface ClvByCohortProps { data: { cohort: string; avg_clv: number }[] }

export function ClvByCohortChart({ data }: ClvByCohortProps) {
  const chartConfig = { avg_clv: { label: 'Avg CLV', color: 'var(--chart-2)' } };
  return (
    <Card className="col-span-2">
      <CardHeader><CardTitle>CLV by Cohort</CardTitle></CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={data} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="cohort" tickLine={false} axisLine={false} tickMargin={10} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="avg_clv" fill="var(--color-avg_clv)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
