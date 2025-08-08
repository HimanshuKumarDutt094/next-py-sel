import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';

interface MostActiveUserCardProps {
  mostActiveUser: {
    user__name: string;
    transaction_count: number;
  } | null;
}

export function MostActiveUserCard({ mostActiveUser }: MostActiveUserCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Most Active User</CardTitle>
      </CardHeader>
      <CardContent>
        {mostActiveUser ? (
          <>
            <p className="text-2xl font-bold">{mostActiveUser.user__name}</p>
            <p className="text-sm text-gray-500">
              Transactions: {mostActiveUser.transaction_count}
            </p>
          </>
        ) : (
          <p className="text-lg text-gray-500">No active users</p>
        )}
      </CardContent>
    </Card>
  );
}
