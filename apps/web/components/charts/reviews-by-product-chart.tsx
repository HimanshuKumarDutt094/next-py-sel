"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import * as React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui/components/select';

interface ReviewsByProductChartProps {
  data: { product_name: string; average_rating: number }[];
}

export function ReviewsByProductChart({ data }: ReviewsByProductChartProps) {
  const chartConfig = {
    average_rating: {
      label: "Average Rating",
      color: "var(--chart-4)",
    },
  };

  const [top, setTop] = React.useState<'all' | '5' | '10'>('all');
  const filteredData = React.useMemo(() => {
    if (top === 'all') return data ?? [];
    const n = Number(top);
    return [...(data ?? [])]
      .sort((a, b) => b.average_rating - a.average_rating)
      .slice(0, n);
  }, [data, top]);

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Reviews by Product</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-3 w-fit">
          <Select value={top} onValueChange={(v) => setTop(v as 'all' | '5' | '10')}>
            <SelectTrigger>
              <SelectValue placeholder="Top" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="5">Top 5</SelectItem>
              <SelectItem value="10">Top 10</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart data={filteredData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="product_name" tickLine={false} tickMargin={10} axisLine={false} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="average_rating" fill="var(--color-average_rating)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
