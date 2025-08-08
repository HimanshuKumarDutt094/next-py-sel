'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface TotalNotificationsCardProps {
  count: number;
}

export function TotalNotificationsCard({ count }: TotalNotificationsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Notifications</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{count}</p>
      </CardContent>
    </Card>
  );
}
