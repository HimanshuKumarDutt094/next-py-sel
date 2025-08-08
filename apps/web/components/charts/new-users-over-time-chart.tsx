import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

interface NewUsersOverTimeChartProps {
  data: { day: string; count: number }[];
}

export function NewUsersOverTimeChart({ data }: NewUsersOverTimeChartProps) {
  const chartConfig = {
    count: {
      label: "New Users",
      color: "var(--chart-3)",
    },
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>New Users Over Time</CardTitle>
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
            <Line dataKey="count" type="monotone" stroke="var(--color-count)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
