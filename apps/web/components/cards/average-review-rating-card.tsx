'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface AverageReviewRatingCardProps {
  rating: number;
}

export function AverageReviewRatingCard({ rating }: AverageReviewRatingCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Average Review Rating</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{Number(rating || 0).toFixed(2)}</p>
      </CardContent>
    </Card>
  );
}
