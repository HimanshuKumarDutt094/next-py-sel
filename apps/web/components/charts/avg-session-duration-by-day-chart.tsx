import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@workspace/ui/components/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

interface AvgSessionDurationByDayProps { data: { day: string; avg_duration: number }[] }

export function AvgSessionDurationByDayChart({ data }: AvgSessionDurationByDayProps) {
  const chartConfig = { avg_duration: { label: 'Avg Duration (s)', color: 'var(--chart-2)' } };
  return (
    <Card>
      <CardHeader><CardTitle>Avg Session Duration (Daily)</CardTitle></CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <LineChart data={data} margin={{ top: 24, right: 16, bottom: 12, left: 12 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={10} tickFormatter={(v) => new Date(v).toLocaleDateString()} />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line dataKey="avg_duration" type="monotone" stroke="var(--color-avg_duration)" strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
