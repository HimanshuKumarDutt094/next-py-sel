import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface LeastStockedItemCardProps {
  leastStockedItem: {
    name: string;
    quantity: number;
  } | null;
}

export function LeastStockedItemCard({ leastStockedItem }: LeastStockedItemCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Least Stocked Item</CardTitle>
      </CardHeader>
      <CardContent>
        {leastStockedItem ? (
          <>
            <p className="text-2xl font-bold">{leastStockedItem.name}</p>
            <p className="text-sm text-gray-500">Quantity: {leastStockedItem.quantity}</p>
          </>
        ) : (
          <p className="text-lg text-gray-500">No items in stock</p>
        )}
      </CardContent>
    </Card>
  );
}
