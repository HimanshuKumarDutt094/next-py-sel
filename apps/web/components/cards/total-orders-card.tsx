'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface TotalOrdersCardProps {
  count: number;
}

export function TotalOrdersCard({ count }: TotalOrdersCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{count}</p>
      </CardContent>
    </Card>
  );
}
