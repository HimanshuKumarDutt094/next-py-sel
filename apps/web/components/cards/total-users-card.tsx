'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface TotalUsersCardProps {
  count: number;
}

export function TotalUsersCard({ count }: TotalUsersCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Users</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{count}</p>
      </CardContent>
    </Card>
  );
}
