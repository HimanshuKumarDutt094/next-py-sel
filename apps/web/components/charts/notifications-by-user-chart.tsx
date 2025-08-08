import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

interface NotificationsByUserChartProps {
  data: { user__name: string; count: number }[];
}

export function NotificationsByUserChart({ data }: NotificationsByUserChartProps) {
  const chartConfig = {
    count: {
      label: "Notification Count",
      color: "var(--chart-2)",
    },
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Notifications by User</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="user__name" tickLine={false} tickMargin={10} axisLine={false} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
