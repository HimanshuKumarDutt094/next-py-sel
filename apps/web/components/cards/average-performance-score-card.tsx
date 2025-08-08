'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface AveragePerformanceScoreCardProps {
  score: number;
}

export function AveragePerformanceScoreCard({ score }: AveragePerformanceScoreCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Performance Score</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{Number(score || 0).toFixed(2)}</p>
      </CardContent>
    </Card>
  );
}
