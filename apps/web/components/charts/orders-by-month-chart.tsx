"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import * as React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui/components/select';

interface OrdersByMonthChartProps {
  data: { month: string; total_price: number }[];
}

export function OrdersByMonthChart({ data }: OrdersByMonthChartProps) {
  const chartConfig = {
    total_price: {
      label: "Total Price",
      color: "var(--chart-2)",
    },
  };

  const [year, setYear] = React.useState<string>('all');
  const years = React.useMemo(() => {
    const ys = new Set<string>();
    for (const d of data ?? []) {
      const dt = new Date(d.month);
      if (!isNaN(dt.getTime())) ys.add(String(dt.getFullYear()));
    }
    return Array.from(ys.values()).sort((a, b) => Number(b) - Number(a));
  }, [data]);

  const filtered = React.useMemo(() => {
    if (year === 'all') return data ?? [];
    return (data ?? []).filter((d) => {
      const dt = new Date(d.month);
      return !isNaN(dt.getTime()) && String(dt.getFullYear()) === year;
    });
  }, [data, year]);

  // Compute a padded Y domain based on filtered data to avoid clipping peaks
  const values = filtered?.map((d) => d.total_price) ?? [];
  let domainMin: number | undefined;
  let domainMax: number | undefined;
  if (values.length > 0) {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = Math.max(max - min, Math.max(Math.abs(max), 1));
    const pad = range * 0.1; // 10% padding
    domainMin = min - pad;
    domainMax = max + pad;
  }

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Orders by Month (Last 2 Years)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-3 flex items-center gap-2">
          <Select value={year} onValueChange={setYear}>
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
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <LineChart data={filtered} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
            />
            {domainMin !== undefined && domainMax !== undefined ? (
              <YAxis domain={[domainMin, domainMax]} tickCount={6} />
            ) : (
              <YAxis />
            )}
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="total_price" type="monotone" stroke="var(--color-total_price)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

