'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import * as React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@workspace/ui/components/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui/components/select';

interface TransactionsOverTimeChartProps {
  data: { date: string; total_amount: number }[];
}

const chartConfig = {
  total_amount: {
    label: "Total Amount",
    color: "var(--chart-2)",
  },
};

export function TransactionsOverTimeChart({ data }: TransactionsOverTimeChartProps) {
  const [granularity, setGranularity] = React.useState<'daily' | 'monthly'>('daily');
  const [year, setYear] = React.useState<string>('all');
  const [isPending, startTransition] = React.useTransition();

  const years = React.useMemo(() => {
    const ys = new Set<string>();
    for (const d of data ?? []) {
      const dt = new Date(d.date);
      if (!isNaN(dt.getTime())) ys.add(String(dt.getFullYear()));
    }
    return Array.from(ys.values()).sort((a, b) => Number(b) - Number(a));
  }, [data]);

  const filtered = React.useMemo(() => {
    if (year === 'all') return data ?? [];
    return (data ?? []).filter((d) => {
      const dt = new Date(d.date);
      return !isNaN(dt.getTime()) && String(dt.getFullYear()) === year;
    });
  }, [data, year]);

  const aggregated = React.useMemo(() => {
    if (granularity === 'daily') return filtered ?? [];
    // Monthly aggregation on filtered set
    const map = new Map<string, number>();
    for (const d of filtered ?? []) {
      const dt = new Date(d.date);
      if (isNaN(dt.getTime())) continue;
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`; // YYYY-MM
      map.set(key, (map.get(key) ?? 0) + d.total_amount);
    }
    return Array.from(map.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([month, total_amount]) => ({ date: `${month}-01`, total_amount }));
  }, [filtered, granularity]);

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-3">
      <CardHeader>
        <CardTitle>Transactions Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-3 flex items-center justify-between gap-3">
          <Tabs
            value={granularity}
            onValueChange={(v) => startTransition(() => setGranularity(v as 'daily' | 'monthly'))}
          >
            <TabsList>
              <TabsTrigger value="daily">Daily</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-2">
            <Select value={year} onValueChange={(v) => startTransition(() => setYear(v))}>
              <SelectTrigger>
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                {years.map((y) => (
                  <SelectItem key={y} value={y}>{y}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {isPending && (
          <div className="text-xs text-muted-foreground mb-2">Filtering…</div>
        )}
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <LineChart data={aggregated}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => {
                const dt = new Date(value);
                if (granularity === 'monthly') {
                  return dt.toLocaleDateString('en-US', { year: '2-digit', month: 'short' });
                }
                return dt.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
              }}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line type="monotone" dataKey="total_amount" stroke="var(--color-total_amount)" />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
