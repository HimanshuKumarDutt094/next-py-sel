import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

interface PerformanceMetricsByTypeChartProps {
  data: { metric_type: string; average_score: number }[];
}

export function PerformanceMetricsByTypeChart({ data }: PerformanceMetricsByTypeChartProps) {
  const chartConfig = {
    average_score: {
      label: "Average Score",
      color: "var(--chart-4)",
    },
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Performance Metrics by Type</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="metric_type" tickLine={false} tickMargin={10} axisLine={false} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="average_score" fill="var(--color-average_score)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
