import { ChartContainer } from '@workspace/ui/components/chart';
import { DailyVisitsChart } from '../../charts/daily-visits-chart';
import { OrdersByMonthChart } from '../../charts/orders-by-month-chart';
import { TransactionsByWeekChart } from '../../charts/transactions-by-week-chart';

export interface KeyChartsSectionProps {
  loadingMap: Record<string, boolean>;
  transactionsByWeek?: { week: string; total_amount: number }[];
  ordersByMonth?: { month: string; total_price: number }[];
}

const Skeleton = ({ height = 'h-64' }: { height?: string }) => (
  <div className={`${height} w-full animate-pulse rounded-md bg-muted/50`} />
);

export function KeyChartsSection({ loadingMap, transactionsByWeek, ordersByMonth }: KeyChartsSectionProps) {
  return (
    <>
      <div className="mb-6">
        {loadingMap['chart.transactions_by_week']
          ? <Skeleton />
          : transactionsByWeek
            ? <TransactionsByWeekChart data={transactionsByWeek} />
            : <Skeleton />}
      </div>
      <div className="mb-6">
        {loadingMap['chart.orders_by_month']
          ? <Skeleton />
          : ordersByMonth
            ? <OrdersByMonthChart data={ordersByMonth} />
            : <Skeleton />}
      </div>
    </>
  );
}
