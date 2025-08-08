import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface TotalRevenueCardProps {
  totalRevenue: number;
}

export function TotalRevenueCard({ totalRevenue }: TotalRevenueCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Revenue</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">${Number(totalRevenue || 0).toFixed(2)}</p>
      </CardContent>
    </Card>
  );
}
