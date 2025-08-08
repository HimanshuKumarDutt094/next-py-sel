import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface MostRecentReviewCardProps {
  mostRecentReview: {
    rating: number;
    comment: string;
    product_name: string;
  } | null;
}

export function MostRecentReviewCard({ mostRecentReview }: MostRecentReviewCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Most Recent Review</CardTitle>
      </CardHeader>
      <CardContent>
        {mostRecentReview ? (
          <>
            <p className="text-2xl font-bold">Rating: {mostRecentReview.rating}/5</p>
            <p className="text-sm text-gray-500">Product: {mostRecentReview.product_name}</p>
            <p className="text-sm text-gray-500">Comment: {mostRecentReview.comment}</p>
          </>
        ) : (
          <p className="text-lg text-gray-500">No recent reviews</p>
        )}
      </CardContent>
    </Card>
  );
}
