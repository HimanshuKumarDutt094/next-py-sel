import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

interface DailyVisitsChartProps {
  data: { day: string; total_visits: number }[];
}

export function DailyVisitsChart({ data }: DailyVisitsChartProps) {
  const chartConfig = {
    total_visits: {
      label: "Total Visits",
      color: "var(--chart-4)",
    },
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Daily Visits</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <LineChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="total_visits" type="monotone" stroke="var(--color-total_visits)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
