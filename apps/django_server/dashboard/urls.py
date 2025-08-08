from django.urls import path

from . import views

urlpatterns = [
    path("signup/", views.signup_view),
    path("status/", views.check_auth),
    path("users/", views.get_all_users),
    path("transactions/", views.get_all_transactions),
    path("orders/", views.get_all_orders),
    path("visit-logs/", views.get_all_visit_logs),
    path("notifications/", views.get_all_notifications),
    path("inventory-items/", views.get_all_inventory_items),
    path("performance-metrics/", views.get_all_performance_metrics),
    path("reviews/", views.get_all_reviews),
    path("analysis-data/", views.get_analysis_data),
    path("summary-data/", views.get_dashboard_summary_data),
    path("inventory-quantity/", views.get_inventory_quantity_data),
    path("orders-by-status/", views.get_orders_by_status_data),
    path("review-ratings/", views.get_review_ratings_data),
    path("notifications-by-read-status/", views.get_notifications_by_read_status_data),
    path("top-visited-pages/", views.get_top_visited_pages_data),
    path("transactions-by-week/", views.get_transactions_by_week),
    path("orders-by-month/", views.get_orders_by_month),
    path("new-users-over-time/", views.get_new_users_over_time),
    path("performance-metrics-by-type/", views.get_performance_metrics_by_type),
    path("inventory-value-by-item/", views.get_inventory_value_by_item),
    path("reviews-by-product/", views.get_reviews_by_product),
    path("notifications-by-user/", views.get_notifications_by_user),
    path("daily-visits/", views.get_daily_visits),
    path("transaction-status-distribution/", views.get_transaction_status_distribution),
    path("order-price-distribution/", views.get_order_price_distribution),
]

# Additional chart endpoints
urlpatterns += [
    path("sales-by-category/", views.get_sales_by_category),
    path("clv-by-cohort/", views.get_clv_by_cohort),
    path("marketing-spend-over-time/", views.get_marketing_spend_over_time),
    path("support-tickets-by-status/", views.get_support_tickets_by_status),
    path("conversion-funnel/", views.get_conversion_funnel),
    path("avg-session-duration-by-day/", views.get_avg_session_duration_by_day),
    path("sales-by-region/", views.get_sales_by_region),
    path("inventory-turnover-by-item/", views.get_inventory_turnover_by_item),
    path("refunds-by-month/", views.get_refunds_by_month),
    path("supplier-performance/", views.get_supplier_performance),
]
