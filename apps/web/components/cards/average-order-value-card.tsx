import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface AverageOrderValueCardProps {
  averageOrderValue: number;
}

export function AverageOrderValueCard({ averageOrderValue }: AverageOrderValueCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Order Value</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">${Number(averageOrderValue || 0).toFixed(2)}</p>
      </CardContent>
    </Card>
  );
}
