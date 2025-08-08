import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

interface OrderPriceDistributionChartProps {
  data: number[]; // Assuming raw prices for now, frontend can bin
}

export function OrderPriceDistributionChart({ data }: OrderPriceDistributionChartProps) {
  // Simple binning logic for demonstration
  const binData = (prices: number[], binSize: number = 100) => {
    const bins: { range: string; count: number }[] = [];
    if (!prices || prices.length === 0) return bins;

    const maxPrice = Math.max(...prices);
    for (let i = 0; i <= maxPrice + binSize; i += binSize) {
      const lowerBound = i;
      const upperBound = i + binSize;
      const count = prices.filter(p => p >= lowerBound && p < upperBound).length;
      bins.push({ range: `$${lowerBound}-${upperBound - 1}`, count });
    }
    return bins.filter(b => b.count > 0); // Only show bins with data
  };

  const binnedData = binData(data);

  const chartConfig = {
    count: {
      label: "Number of Orders",
      color: "var(--chart-5)",
    },
  };

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Order Price Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={binnedData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="range" tickLine={false} tickMargin={10} axisLine={false} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
