'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface TotalInventoryItemsCardProps {
  count: number;
}

export function TotalInventoryItemsCard({ count }: TotalInventoryItemsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Inventory Items</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{count}</p>
      </CardContent>
    </Card>
  );
}
