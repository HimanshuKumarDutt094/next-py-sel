import { Card, CardContent } from '@workspace/ui/components/card';
import { AverageOrderValueCard } from '../../cards/average-order-value-card';
import { AveragePerformanceScoreCard } from '../../cards/average-performance-score-card';
import { AverageReviewRatingCard } from '../../cards/average-review-rating-card';
import { LatestTransactionCard } from '../../cards/latest-transaction-card';
import { LeastStockedItemCard } from '../../cards/least-stocked-item-card';
import { MostActiveUserCard } from '../../cards/most-active-user-card';
import { MostRecentReviewCard } from '../../cards/most-recent-review-card';
import { TotalInventoryItemsCard } from '../../cards/total-inventory-items-card';
import { TotalNotificationsCard } from '../../cards/total-notifications-card';
import { TotalOrdersCard } from '../../cards/total-orders-card';
import { TotalTransactionsCard } from '../../cards/total-transactions-card';
import { TotalUsersCard } from '../../cards/total-users-card';
import { UniquePagesVisitedCard } from '../../cards/unique-pages-visited-card';

export interface SummaryKpisSectionProps {
  loadingMap: Record<string, boolean>;
  usersCount: number;
  transactionsCount: number;
  ordersCount: number;
  notificationsCount: number;
  inventoryItemsCount: number;
  averagePerformanceScore: number;
  averageReviewRating: number;
  uniquePagesVisitedCount: number;
  summaryData: {
    total_revenue: number;
    average_order_value: number;
    latest_transaction: { amount: number; timestamp: string; status: string } | null;
    most_active_user: { user__name: string; transaction_count: number } | null;
    least_stocked_item: { name: string; quantity: number } | null;
    most_recent_review: { rating: number; comment: string; product_name: string } | null;
  } | null;
}

const Skeleton = ({ height = 'h-24' }: { height?: string }) => (
  <div className={`${height} w-full animate-pulse rounded-md bg-muted/50`} />
);

export function SummaryKpisSection(props: SummaryKpisSectionProps) {
  const {
    loadingMap,
    usersCount,
    transactionsCount,
    ordersCount,
    notificationsCount,
    inventoryItemsCount,
    averagePerformanceScore,
    averageReviewRating,
    uniquePagesVisitedCount,
    summaryData,
  } = props;

  return (
      <div className="mb-6 min-w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <div className="mb-6">
        {loadingMap['users'] ? <Skeleton /> : <TotalUsersCard count={usersCount} />}
      </div>
      <div className="mb-6">
        {loadingMap['transactions'] ? <Skeleton /> : <TotalTransactionsCard count={transactionsCount} />}
      </div>
      <div className="mb-6">
        {loadingMap['orders'] ? <Skeleton /> : <TotalOrdersCard count={ordersCount} />}
      </div>
      <div className="mb-6">
        {loadingMap['notifications'] ? <Skeleton /> : <TotalNotificationsCard count={notificationsCount} />}
      </div>
      <div className="mb-6">
        {loadingMap['inventory_items'] ? <Skeleton /> : <TotalInventoryItemsCard count={inventoryItemsCount} />}
      </div>
      <div className="mb-6">
        {loadingMap['performance_metrics'] ? <Skeleton /> : <AveragePerformanceScoreCard score={averagePerformanceScore} />}
      </div>
      <div className="mb-6">
        {loadingMap['reviews'] ? <Skeleton /> : <AverageReviewRatingCard rating={averageReviewRating} />}
      </div>
      <div className="mb-6">
        {loadingMap['visit_logs'] ? <Skeleton /> : <UniquePagesVisitedCard count={uniquePagesVisitedCount} />}
      </div>
       
        {loadingMap['summary_data'] ? (
          <Skeleton />
        ) : summaryData ? (
          <>
              
                    {/* Total Revenue */}
                    <div className="mb-6">
                      <Card className="border">
                        <CardContent className="p-4">
                          {`Total Revenue: $${summaryData.total_revenue}`}
                        </CardContent>
                      </Card>
                    </div>
                    {/* Average Order Value */}
                    <div className="mb-6">
                      <AverageOrderValueCard averageOrderValue={summaryData.average_order_value} />
                    </div>
                    {/* Latest Transaction */}
                    <div className="mb-6">
                      <LatestTransactionCard latestTransaction={summaryData.latest_transaction} />
                    </div>
                    {/* Most Active User */}
                    <div className="mb-6">
                      <MostActiveUserCard mostActiveUser={summaryData.most_active_user} />
                    </div>
                    {/* Least Stocked Item */}
                    <div className="mb-6">
                      <LeastStockedItemCard leastStockedItem={summaryData.least_stocked_item} />
                    </div>
                    {/* Most Recent Review */}
                    <div className="mb-6">
                      <MostRecentReviewCard mostRecentReview={summaryData.most_recent_review} />
                    </div>
                 </>
            ) : (
              <Card>
            <CardContent className="p-4 text-sm text-muted-foreground">Summary unavailable</CardContent>
          </Card>
        )}
       
      </div>
  );
}
