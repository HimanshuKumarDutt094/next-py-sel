"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import * as React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui/components/select';

interface InventoryTurnoverByItemProps { data: { item_name: string; turnover: number }[] }

export function InventoryTurnoverByItemChart({ data }: InventoryTurnoverByItemProps) {
  const chartConfig = { turnover: { label: 'Turnover', color: 'var(--chart-4)' } };
  const [top, setTop] = React.useState<'all' | '5' | '10'>('all');
  const filteredData = React.useMemo(() => {
    if (top === 'all') return data ?? [];
    const n = Number(top);
    return [...(data ?? [])].sort((a, b) => b.turnover - a.turnover).slice(0, n);
  }, [data, top]);
  return (
    <Card>
      <CardHeader><CardTitle>Inventory Turnover by Item</CardTitle></CardHeader>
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
          <BarChart data={filteredData} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="item_name" tickLine={false} axisLine={false} tickMargin={10} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="turnover" fill="var(--color-turnover)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
