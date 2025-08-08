import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

interface TransactionsByWeekChartProps {
  data: { week: string; total_amount: number }[];
}

export function TransactionsByWeekChart({ data }: TransactionsByWeekChartProps) {
  const chartConfig = {
    total_amount: {
      label: "Total Amount",
      color: "var(--chart-1)",
    },
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Transactions by Week (Last 6 Months)</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <LineChart data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="week"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="total_amount" type="monotone" stroke="var(--color-total_amount)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
