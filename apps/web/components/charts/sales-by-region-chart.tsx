"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import * as React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui/components/select';

interface SalesByRegionProps { data: { region: string; total: number }[] }

export function SalesByRegionChart({ data }: SalesByRegionProps) {
  const chartConfig = { total: { label: 'Sales', color: 'var(--chart-1)' } };
  const [top, setTop] = React.useState<'all' | '5' | '10'>('all');
  const filteredData = React.useMemo(() => {
    if (top === 'all') return data ?? [];
    const n = Number(top);
    return [...(data ?? [])].sort((a, b) => b.total - a.total).slice(0, n);
  }, [data, top]);

  return (
    <Card>
      <CardHeader><CardTitle>Sales by Region</CardTitle></CardHeader>
      <CardContent>
        <div className="mb-3">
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
          <BarChart data={filteredData} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="region" tickLine={false} axisLine={false} tickMargin={10} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="total" fill="var(--color-total)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
