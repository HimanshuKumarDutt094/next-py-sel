import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Pie, PieChart, Cell } from 'recharts';

interface OrdersByStatusChartProps {
  data: { status: string; count: number }[];
}

export function OrdersByStatusChart({ data }: OrdersByStatusChartProps) {
  const chartConfig = {
    count: {
      label: "Count",
    },
    processing: {
      label: "Processing",
      color: "var(--chart-1)",
    },
    delivered: {
      label: "Delivered",
      color: "var(--chart-2)",
    },
    cancelled: {
      label: "Cancelled",
      color: "var(--chart-3)",
    },
    shipped:{
      label:"Shipped",
      color:"var(--chart-4)"
    }
  };

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-3">
      <CardHeader>
        <CardTitle>Orders by Status</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="status" />} />
            <Pie
              data={data}
              dataKey="count"
              nameKey="status"
              innerRadius={60}
              outerRadius={80}
              label
            >
              {/** Color each segment using CSS variables provided by ChartContainer (var(--color-<status>)). */}
              {data?.map((d) => (
                <Cell key={d.status} fill={`var(--color-${d.status})`} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
