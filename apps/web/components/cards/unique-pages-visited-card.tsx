'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface UniquePagesVisitedCardProps {
  count: number;
}

export function UniquePagesVisitedCard({ count }: UniquePagesVisitedCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Unique Pages Visited</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{count}</p>
      </CardContent>
    </Card>
  );
}
