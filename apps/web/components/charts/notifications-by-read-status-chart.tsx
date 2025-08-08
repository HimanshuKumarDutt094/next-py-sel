import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Pie, PieChart, Cell } from 'recharts';

interface NotificationsByReadStatusChartProps {
  data: { is_read: boolean; count: number }[];
}

export function NotificationsByReadStatusChart({ data }: NotificationsByReadStatusChartProps) {
  const chartConfig = {
    count: {
      label: "Count",
    },
    true: {
      label: "Read",
      color: "var(--chart-4)",
    },
    false: {
      label: "Unread",
      color: "var(--chart-3)",
    },
  };
  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-3">
      <CardHeader>
      
        <CardTitle>Notifications by Read Status</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="read" />} />
            <Pie
              data={data}
              dataKey="count"
              nameKey="read"
              innerRadius={60}
              outerRadius={80}
              label
            >
              {data?.map((d, idx) => (
                d.is_read ? (  
                  <Cell key={idx} fill="var(--chart-1)" />
                ) : (
                  <Cell key={idx} fill="var(--chart-2)" />
                )
              ))}
              
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
