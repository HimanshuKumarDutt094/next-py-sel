import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface LatestTransactionCardProps {
  latestTransaction: {
    amount: number;
    timestamp: string;
    status: string;
  } | null;
}

export function LatestTransactionCard({ latestTransaction }: LatestTransactionCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest Transaction</CardTitle>
      </CardHeader>
      <CardContent>
        {latestTransaction ? (
          <>
            <p className="text-2xl font-bold">${Number(latestTransaction.amount || 0).toFixed(2)}</p>
            <p className="text-sm text-gray-500">Status: {latestTransaction.status}</p>
            <p className="text-sm text-gray-500">
              {new Date(latestTransaction.timestamp).toLocaleString()}
            </p>
          </>
        ) : (
          <p className="text-lg text-gray-500">No recent transactions</p>
        )}
      </CardContent>
    </Card>
  );
}
