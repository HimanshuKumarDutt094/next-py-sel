"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import * as React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui/components/select';

interface InventoryQuantityChartProps {
  data: { name: string; total_quantity: number }[];
}

export function InventoryQuantityChart({ data }: InventoryQuantityChartProps) {
  const chartConfig = {
    total_quantity: {
      label: "Total Quantity",
      color: "var(--chart-1)",
    },
  };

  const [top, setTop] = React.useState<'all' | '5' | '10'>('all');
  const filteredData = React.useMemo(() => {
    if (top === 'all') return data ?? [];
    const n = Number(top);
    return [...(data ?? [])]
      .sort((a, b) => b.total_quantity - a.total_quantity)
      .slice(0, n);
  }, [data, top]);

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-3">
      <CardHeader>
        <CardTitle>Inventory Quantity by Item</CardTitle>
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
            <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="total_quantity" fill="var(--color-total_quantity)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
