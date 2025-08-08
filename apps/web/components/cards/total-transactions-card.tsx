'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface TotalTransactionsCardProps {
  count: number;
}

export function TotalTransactionsCard({ count }: TotalTransactionsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{count}</p>
      </CardContent>
    </Card>
  );
}
