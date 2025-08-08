'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { useEffect, useState } from 'react';
import { AverageOrderValueCard } from './cards/average-order-value-card';
import { AveragePerformanceScoreCard } from './cards/average-performance-score-card';
import { AverageReviewRatingCard } from './cards/average-review-rating-card';
import { LatestTransactionCard } from './cards/latest-transaction-card';
import { LeastStockedItemCard } from './cards/least-stocked-item-card';
import { MostActiveUserCard } from './cards/most-active-user-card';
import { MostRecentReviewCard } from './cards/most-recent-review-card';
import { TotalInventoryItemsCard } from './cards/total-inventory-items-card';
import { TotalNotificationsCard } from './cards/total-notifications-card';
import { TotalOrdersCard } from './cards/total-orders-card';
import { TotalRevenueCard } from './cards/total-revenue-card';
import { TotalTransactionsCard } from './cards/total-transactions-card';
import { TotalUsersCard } from './cards/total-users-card';
import { UniquePagesVisitedCard } from './cards/unique-pages-visited-card';
import { DailyVisitsChart } from './charts/daily-visits-chart';
import { SalesByCategoryChart } from './charts/sales-by-category-chart';
import { ClvByCohortChart } from './charts/clv-by-cohort-chart';
import { MarketingSpendOverTimeChart } from './charts/marketing-spend-over-time-chart';
import { SupportTicketsByStatusChart } from './charts/support-tickets-by-status-chart';
import { ConversionFunnelChart } from './charts/conversion-funnel-chart';
import { AvgSessionDurationByDayChart } from './charts/avg-session-duration-by-day-chart';
import { SalesByRegionChart } from './charts/sales-by-region-chart';
import { InventoryTurnoverByItemChart } from './charts/inventory-turnover-by-item-chart';
import { RefundsByMonthChart } from './charts/refunds-by-month-chart';
import { SupplierPerformanceChart } from './charts/supplier-performance-chart';
import { InventoryQuantityChart } from './charts/inventory-quantity-chart';
import { InventoryValueByItemChart } from './charts/inventory-value-by-item-chart';
import { NewUsersOverTimeChart } from './charts/new-users-over-time-chart';
import { NotificationsByReadStatusChart } from './charts/notifications-by-read-status-chart';
import { NotificationsByUserChart } from './charts/notifications-by-user-chart';
import { OrderPriceDistributionChart } from './charts/order-price-distribution-chart';
import { OrdersByMonthChart } from './charts/orders-by-month-chart';
import { OrdersByStatusChart } from './charts/orders-by-status-chart';
import { PerformanceMetricsByTypeChart } from './charts/performance-metrics-by-type-chart';
import { ReviewRatingsChart } from './charts/review-ratings-chart';
import { ReviewsByProductChart } from './charts/reviews-by-product-chart';
import { TopVisitedPagesChart } from './charts/top-visited-pages-chart';
import { TransactionStatusDistributionChart } from './charts/transaction-status-distribution-chart';
import { TransactionsByWeekChart } from './charts/transactions-by-week-chart';
import { TransactionsOverTimeChart } from './charts/transactions-over-time-chart';
import { UserPerformanceScatterChart } from './charts/user-performance-scatter-chart';
import { UsersByAgeChart } from './charts/users-by-age-chart';
import { SummaryKpisSection } from './dashboard/sections/summary-kpis-section';
// removed in favor of unified grid map rendering
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@workspace/ui/components/tabs';

interface UserData {
  id: number;
  name: string;
  age: number;
  about: string;
  dob: string;
}

interface TransactionData {
  id: number;
  amount: number;
  timestamp: string;
  status: string;
}

interface OrderData {
  id: number;
  user_id?: number;
  total_price: number | string;
  status: string;
  ordered_at: string;
  transaction_id?: number;
}

interface VisitLogData {
  id: number;
  page: string;
  timestamp: string;
}

interface NotificationData {
  id: number;
  user_id?: number;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

interface InventoryItemData {
  id: number;
  name: string;
  quantity: number;
  price: number;
}

interface PerformanceMetricData {
  id: number;
  score: number;
  date: string;
  user: {
    name: string;
    age: number;
  };
}

interface ReviewData {
  id: number;
  rating: number;
  comment: string;
  created_at: string;
  product_name: string;
}

interface TransactionsByWeekData {
  week: string;
  total_amount: number;
}

interface OrdersByMonthData {
  month: string;
  total_price: number;
}

interface NewUsersOverTimeData {
  day: string;
  count: number;
}

interface PerformanceMetricsByTypeData {
  metric_type: string;
  average_score: number;
}

interface InventoryValueByItemData {
  name: string;
  total_value: number;
}

interface ReviewsByProductData {
  product_name: string;
  average_rating: number;
}

interface NotificationsByUserData {
  user__name: string;
  count: number;
}

interface DailyVisitsData {
  day: string;
  total_visits: number;
}

interface TransactionStatusDistributionData {
  status: string;
  count: number;
}

interface SalesByCategoryData { category: string; total: number }
interface ClvByCohortData { cohort: string; avg_clv: number }
interface MarketingSpendOverTimeData { month: string; total_spend: number }
interface SupportTicketsByStatusData { status: string; count: number }
interface ConversionFunnelData { step: string; count: number; sequence?: number }
interface AvgSessionDurationByDayData { day: string; avg_duration: number }
interface SalesByRegionData { region: string; total: number }
interface InventoryTurnoverByItemData { item_name: string; turnover: number }
interface RefundsByMonthData { month: string; total: number }
interface SupplierPerformanceData { supplier: string; avg_score: number }

interface AnalysisData {
  bar_chart: { age_group: string; count: number }[];
  line_chart: { date: string; total_amount: number }[];
  scatter_plot: { user_name: string; age: number; score: number }[];
  heatmap: { user: string; page: string; visits: number }[];
}

interface ChartData {
  inventory_quantity: { name: string; total_quantity: number }[];
  orders_by_status: { status: string; count: number }[];
  review_ratings: { rating: number; count: number }[];
  notifications_by_read_status: { is_read: boolean; count: number }[];
  top_visited_pages: { page: string; visits: number }[];
  transactions_by_week: TransactionsByWeekData[];
  orders_by_month: OrdersByMonthData[];
  new_users_over_time: NewUsersOverTimeData[];
  performance_metrics_by_type: PerformanceMetricsByTypeData[];
  inventory_value_by_item: InventoryValueByItemData[];
  reviews_by_product: ReviewsByProductData[];
  notifications_by_user: NotificationsByUserData[];
  daily_visits: DailyVisitsData[];
  transaction_status_distribution: TransactionStatusDistributionData[];
  order_price_distribution: number[];
  sales_by_category: SalesByCategoryData[];
  clv_by_cohort: ClvByCohortData[];
  marketing_spend_over_time: MarketingSpendOverTimeData[];
  support_tickets_by_status: SupportTicketsByStatusData[];
  conversion_funnel: ConversionFunnelData[];
  avg_session_duration_by_day: AvgSessionDurationByDayData[];
  sales_by_region: SalesByRegionData[];
  inventory_turnover_by_item: InventoryTurnoverByItemData[];
  refunds_by_month: RefundsByMonthData[];
  supplier_performance: SupplierPerformanceData[];
}

interface DashboardSummaryData {
  total_revenue: number;
  average_order_value: number;
  latest_transaction: {
    amount: number;
    timestamp: string;
    status: string;
  } | null;
  most_active_user: {
    user__name: string;
    transaction_count: number;
  } | null;
  least_stocked_item: {
    name: string;
    quantity: number;
  } | null;
  most_recent_review: {
    rating: number;
    comment: string;
    product_name: string;
  } | null;
}

interface DashboardData {
  users: UserData[];
  transactions: TransactionData[];
  orders: OrderData[];
  visit_logs: VisitLogData[];
  notifications: NotificationData[];
  inventory_items: InventoryItemData[];
  performance_metrics: PerformanceMetricData[];
  reviews: ReviewData[];
  analysis_data: AnalysisData;
  summary_data: DashboardSummaryData;
  chart_data: ChartData;
}

const fetcher = async (url: string) => {
  const res = await fetch(url, { credentials: 'include' });
  if (!res.ok) {
    throw new Error(`Failed to fetch from ${url}`);
  }
  return res.json();
};

export function DashboardLayout() {
  // Store partial data so each section can render as it arrives
  const [data, setData] = useState<Partial<DashboardData>>({ chart_data: {} as Partial<ChartData> } as Partial<DashboardData>);
  const [loadingMap, setLoadingMap] = useState<Record<string, boolean>>({});
  const [errorMap, setErrorMap] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'cards' | 'charts'>('cards');

  // simple skeleton block
  const Skeleton = ({ height = 'h-32' }: { height?: string }) => (
    <div className={`relative w-full ${height} rounded-md bg-muted/50 overflow-hidden`}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: 'translateX(-100%)',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
          animation: 'shimmer 1.8s infinite',
        }}
      />
      <style>{`@keyframes shimmer { 100% { transform: translateX(100%); } }`}</style>
    </div>
  );

  useEffect(() => {
    const setLoading = (key: string, val: boolean) =>
      setLoadingMap((prev) => ({ ...prev, [key]: val }));
    const setErr = (key: string, message: string) =>
      setErrorMap((prev) => ({ ...prev, [key]: message }));

    const load = async (key: string, url: string, mapFn: (json: any) => any) => {
      setLoading(key, true);
      try {
        const json = await fetcher(url);
        const value = mapFn(json);
        setData((prev) => {
          // special handling for chart_data nested fields
          if (key.startsWith('chart.')) {
            const chartKey = key.replace('chart.', '') as keyof ChartData;
            return {
              ...prev,
              chart_data: { ...(prev.chart_data as Partial<ChartData>), [chartKey]: value },
            } as Partial<DashboardData>;
          }
          return { ...prev, [key]: value } as Partial<DashboardData>;
        });
      } catch (e: any) {
        console.error(`Error fetching ${key}:`, e);
        setErr(key, 'Failed to load');
      } finally {
        setLoading(key, false);
      }
    };

    // main datasets
    load('users', 'http://localhost:8000/users/', (j) => j.users);
    load('transactions', 'http://localhost:8000/transactions/', (j) => j.transactions);
    load('orders', 'http://localhost:8000/orders/', (j) => j.orders);
    load('visit_logs', 'http://localhost:8000/visit-logs/', (j) => j.visit_logs);
    load('notifications', 'http://localhost:8000/notifications/', (j) => j.notifications);
    load('inventory_items', 'http://localhost:8000/inventory-items/', (j) => j.inventory_items);
    load('performance_metrics', 'http://localhost:8000/performance-metrics/', (j) => j.performance_metrics);
    load('reviews', 'http://localhost:8000/reviews/', (j) => j.reviews);
    load('analysis_data', 'http://localhost:8000/analysis-data/', (j) => j);
    load('summary_data', 'http://localhost:8000/summary-data/', (j) => j);

    // charts
    load('chart.inventory_quantity', 'http://localhost:8000/inventory-quantity/', (j) => j.inventory_quantity);
    load('chart.orders_by_status', 'http://localhost:8000/orders-by-status/', (j) => j.orders_by_status);
    load('chart.review_ratings', 'http://localhost:8000/review-ratings/', (j) => j.review_ratings);
    load('chart.notifications_by_read_status', 'http://localhost:8000/notifications-by-read-status/', (j) => j.notifications_by_read_status);
    load('chart.top_visited_pages', 'http://localhost:8000/top-visited-pages/', (j) => j.top_visited_pages);
    load('chart.transactions_by_week', 'http://localhost:8000/transactions-by-week/', (j) => j.transactions_by_week);
    load('chart.orders_by_month', 'http://localhost:8000/orders-by-month/', (j) => j.orders_by_month);
    load('chart.new_users_over_time', 'http://localhost:8000/new-users-over-time/', (j) => j.new_users_over_time);
    load('chart.performance_metrics_by_type', 'http://localhost:8000/performance-metrics-by-type/', (j) => j.performance_metrics_by_type);
    load('chart.inventory_value_by_item', 'http://localhost:8000/inventory-value-by-item/', (j) => j.inventory_value_by_item);
    load('chart.reviews_by_product', 'http://localhost:8000/reviews-by-product/', (j) => j.reviews_by_product);
    load('chart.notifications_by_user', 'http://localhost:8000/notifications-by-user/', (j) => j.notifications_by_user);
    load('chart.daily_visits', 'http://localhost:8000/daily-visits/', (j) => j.daily_visits);
    load('chart.transaction_status_distribution', 'http://localhost:8000/transaction-status-distribution/', (j) => j.transaction_status_distribution);
    load('chart.order_price_distribution', 'http://localhost:8000/order-price-distribution/', (j) => j.order_price_distribution);
    // new charts
    load('chart.sales_by_category', 'http://localhost:8000/sales-by-category/', (j) => j.sales_by_category);
    load('chart.clv_by_cohort', 'http://localhost:8000/clv-by-cohort/', (j) => j.clv_by_cohort);
    load('chart.marketing_spend_over_time', 'http://localhost:8000/marketing-spend-over-time/', (j) => j.marketing_spend_over_time);
    load('chart.support_tickets_by_status', 'http://localhost:8000/support-tickets-by-status/', (j) => j.support_tickets_by_status);
    load('chart.conversion_funnel', 'http://localhost:8000/conversion-funnel/', (j) => j.conversion_funnel);
    load('chart.avg_session_duration_by_day', 'http://localhost:8000/avg-session-duration-by-day/', (j) => j.avg_session_duration_by_day);
    load('chart.sales_by_region', 'http://localhost:8000/sales-by-region/', (j) => j.sales_by_region);
    load('chart.inventory_turnover_by_item', 'http://localhost:8000/inventory-turnover-by-item/', (j) => j.inventory_turnover_by_item);
    load('chart.refunds_by_month', 'http://localhost:8000/refunds-by-month/', (j) => j.refunds_by_month);
    load('chart.supplier_performance', 'http://localhost:8000/supplier-performance/', (j) => j.supplier_performance);
  }, []);

  const pm = data.performance_metrics ?? [];
  const rv = data.reviews ?? [];
  const vl = data.visit_logs ?? [];
  const averagePerformanceScore = pm.length > 0
    ? pm.reduce((sum, item) => sum + item.score, 0) / pm.length
    : 0;

  const averageReviewRating = rv.length > 0
    ? rv.reduce((sum, item) => sum + item.rating, 0) / rv.length
    : 0;

  const uniquePagesVisitedCount = new Set(vl.map((log) => log.page)).size;

  return (
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'cards' | 'charts')}>
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="cards">Card Stats</TabsTrigger>
            <TabsTrigger value="charts">Chart Stats</TabsTrigger>
          </TabsList>
      </div>
<TabsContent value="cards">
<div className="">
          <SummaryKpisSection
            loadingMap={loadingMap}
            usersCount={(data.users ?? []).length}
            transactionsCount={(data.transactions ?? []).length}
            ordersCount={(data.orders ?? []).length}
            notificationsCount={(data.notifications ?? []).length}
            inventoryItemsCount={(data.inventory_items ?? []).length}
            averagePerformanceScore={averagePerformanceScore}
            averageReviewRating={averageReviewRating}
            uniquePagesVisitedCount={uniquePagesVisitedCount}
            summaryData={data.summary_data ?? null}
          />
        </div>
</TabsContent>
 <TabsContent value="charts">
   {(() => {
     // fixed list of 24 slots; each will progressively render as its data arrives
     const tiles: string[] = [
       'chart.transactions_by_week',
       'chart.orders_by_month',
       'analysis.bar',
       'analysis.line',
       'analysis.scatter',
       'chart.inventory_quantity',
       'chart.orders_by_status',
       'chart.review_ratings',
       'chart.notifications_by_read_status',
       'chart.top_visited_pages',
       'chart.new_users_over_time',
       'chart.performance_metrics_by_type',
       'chart.inventory_value_by_item',
       'chart.reviews_by_product',
       'chart.notifications_by_user',
       'chart.daily_visits',
       'chart.transaction_status_distribution',
       'chart.order_price_distribution',
       'chart.sales_by_category',
       'chart.clv_by_cohort',
       'chart.marketing_spend_over_time',
       'chart.support_tickets_by_status',
       'chart.conversion_funnel',
       'chart.avg_session_duration_by_day',
     ];

     const renderTile = (key: string) => {
       const h = 'h-[500px]';
       const isAnalysis = key.startsWith('analysis');
       if (isAnalysis) {
         if (loadingMap['analysis_data']) return <Skeleton height={h} />;
         if (!data.analysis_data) return <Skeleton height={h} />;
         if (key === 'analysis.bar') return <UsersByAgeChart data={data.analysis_data.bar_chart} />;
         if (key === 'analysis.line') return <TransactionsOverTimeChart data={data.analysis_data.line_chart} />;
         if (key === 'analysis.scatter') return <UserPerformanceScatterChart data={data.analysis_data.scatter_plot} />;
         return <Skeleton height={h} />;
       }

       const lm = loadingMap[key];
       const cd: Partial<ChartData> = (data.chart_data ?? {}) as Partial<ChartData>;
       if (lm) return <Skeleton height={h} />;
       switch (key) {
         case 'chart.transactions_by_week':
           return cd.transactions_by_week ? <TransactionsByWeekChart data={cd.transactions_by_week} /> : <Skeleton height={h} />;
         case 'chart.orders_by_month':
           return cd.orders_by_month ? <OrdersByMonthChart data={cd.orders_by_month} /> : <Skeleton height={h} />;
         case 'chart.inventory_quantity':
           return cd.inventory_quantity ? <InventoryQuantityChart data={cd.inventory_quantity} /> : <Skeleton height={h} />;
         case 'chart.orders_by_status':
           return cd.orders_by_status ? <OrdersByStatusChart data={cd.orders_by_status} /> : <Skeleton height={h} />;
         case 'chart.review_ratings':
           return cd.review_ratings ? <ReviewRatingsChart data={cd.review_ratings} /> : <Skeleton height={h} />;
         case 'chart.notifications_by_read_status':
           return cd.notifications_by_read_status ? <NotificationsByReadStatusChart data={cd.notifications_by_read_status} /> : <Skeleton height={h} />;
         case 'chart.top_visited_pages':
           return cd.top_visited_pages ? <TopVisitedPagesChart data={cd.top_visited_pages} /> : <Skeleton height={h} />;
         case 'chart.new_users_over_time':
           return cd.new_users_over_time ? <NewUsersOverTimeChart data={cd.new_users_over_time} /> : <Skeleton height={h} />;
         case 'chart.performance_metrics_by_type':
           return cd.performance_metrics_by_type ? <PerformanceMetricsByTypeChart data={cd.performance_metrics_by_type} /> : <Skeleton height={h} />;
         case 'chart.inventory_value_by_item':
           return cd.inventory_value_by_item ? <InventoryValueByItemChart data={cd.inventory_value_by_item} /> : <Skeleton height={h} />;
         case 'chart.reviews_by_product':
           return cd.reviews_by_product ? <ReviewsByProductChart data={cd.reviews_by_product} /> : <Skeleton height={h} />;
         case 'chart.notifications_by_user':
           return cd.notifications_by_user ? <NotificationsByUserChart data={cd.notifications_by_user} /> : <Skeleton height={h} />;
         case 'chart.daily_visits':
           return cd.daily_visits ? <DailyVisitsChart data={cd.daily_visits} /> : <Skeleton height={h} />;
         case 'chart.transaction_status_distribution':
           return cd.transaction_status_distribution ? <TransactionStatusDistributionChart data={cd.transaction_status_distribution} /> : <Skeleton height={h} />;
         case 'chart.order_price_distribution':
           return cd.order_price_distribution ? <OrderPriceDistributionChart data={cd.order_price_distribution} /> : <Skeleton height={h} />;
         case 'chart.sales_by_category':
           return cd.sales_by_category ? <SalesByCategoryChart data={cd.sales_by_category} /> : <Skeleton height={h} />;
         case 'chart.clv_by_cohort':
           return cd.clv_by_cohort ? <ClvByCohortChart data={cd.clv_by_cohort} /> : <Skeleton height={h} />;
         case 'chart.marketing_spend_over_time':
           return cd.marketing_spend_over_time ? <MarketingSpendOverTimeChart data={cd.marketing_spend_over_time} /> : <Skeleton height={h} />;
         case 'chart.support_tickets_by_status':
           return cd.support_tickets_by_status ? <SupportTicketsByStatusChart data={cd.support_tickets_by_status} /> : <Skeleton height={h} />;
         case 'chart.conversion_funnel':
           return cd.conversion_funnel ? <ConversionFunnelChart data={cd.conversion_funnel} /> : <Skeleton height={h} />;
         case 'chart.avg_session_duration_by_day':
           return cd.avg_session_duration_by_day ? <AvgSessionDurationByDayChart data={cd.avg_session_duration_by_day} /> : <Skeleton height={h} />;
         default:
           return <Skeleton height={h} />;
       }
     };

     return (
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
         {tiles.map((key) => (
           <div key={key} className="mb-6 break-inside-avoid">
             {renderTile(key)}
           </div>
         ))}
       </div>
     );
   })()}
 </TabsContent>
    </div>
    </Tabs>

  );
}
