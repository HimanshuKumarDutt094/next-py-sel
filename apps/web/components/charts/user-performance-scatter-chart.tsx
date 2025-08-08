'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Scatter, ScatterChart, XAxis, YAxis, ZAxis } from 'recharts';
import * as React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui/components/select';

interface UserPerformanceScatterChartProps {
  data: { user_name: string; age: number; score: number }[];
}

const chartConfig = {
  score: {
    label: "Score",
    color: "var(--chart-3)",
  },
};

export function UserPerformanceScatterChart({ data }: UserPerformanceScatterChartProps) {
  const [ageGroup, setAgeGroup] = React.useState<'all' | '<25' | '25-34' | '35-44' | '45-54' | '55+'>('all');

  const rawPoints = Array.isArray(data)
    ? data.filter((d) => Number.isFinite(d.age) && Number.isFinite(d.score))
    : [];

  const points = React.useMemo(() => {
    if (ageGroup === 'all') return rawPoints;
    const inGroup = (age: number) => {
      switch (ageGroup) {
        case '<25':
          return age < 25;
        case '25-34':
          return age >= 25 && age <= 34;
        case '35-44':
          return age >= 35 && age <= 44;
        case '45-54':
          return age >= 45 && age <= 54;
        case '55+':
          return age >= 55;
      }
    };
    return rawPoints.filter((p) => inGroup(p.age));
  }, [rawPoints, ageGroup]);

  return (
    <Card className="col-span-1 md:col-span-2 lg:col-span-3">
      <CardHeader>
        <CardTitle>User Age vs. Performance Score</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-3 w-fit">
          <Select value={ageGroup} onValueChange={(v) => setAgeGroup(v as any)}>
            <SelectTrigger>
              <SelectValue placeholder="Age group" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ages</SelectItem>
              <SelectItem value="<25">Under 25</SelectItem>
              <SelectItem value="25-34">25–34</SelectItem>
              <SelectItem value="35-44">35–44</SelectItem>
              <SelectItem value="45-54">45–54</SelectItem>
              <SelectItem value="55+">55+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <ScatterChart>
            <CartesianGrid />
            <XAxis type="number" dataKey="age" name="Age" unit="years" />
            <YAxis type="number" dataKey="score" name="Score" />
            <ZAxis dataKey="user_name" name="User" />
            <ChartTooltip cursor={{ strokeDasharray: '3 3' }} content={<ChartTooltipContent />} />
            <Scatter name="Performance" data={points} fill="var(--color-score)" />
          </ScatterChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
