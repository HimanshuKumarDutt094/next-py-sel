import logging
from datetime import timedelta
from typing import Any

from django.contrib.auth.decorators import login_required
from django.db import models
from django.db.models.functions import TruncDay, TruncMonth, TruncWeek
from django.http import HttpRequest, JsonResponse
from django.utils import timezone

from .models import (
    InventoryItemModel,
    NotificationModel,
    OrderModel,
    PerformanceMetricsModel,
    ReviewModel,
    TransactionModel,
    UserModel,
    VisitLogModel,
    # New models for additional charts
    SalesByCategoryModel,
    CustomerLifetimeValueModel,
    MarketingSpendModel,
    SupportTicketModel,
    ConversionFunnelModel,
    SessionMetricModel,
    GeoSalesModel,
    InventoryTurnoverModel,
    RefundModel,
    SupplierPerformanceModel,
)

logger = logging.getLogger(__name__)


# ---------- Existing chart endpoints ----------

@login_required
def get_analysis_data(req: HttpRequest):
    # Bar Chart: User counts by age group
    age_groups: dict[str, int] = {}
    for user in UserModel.objects.all():
        age_group = f"{(user.age // 10) * 10}-{(user.age // 10) * 10 + 9}"
        age_groups[age_group] = age_groups.get(age_group, 0) + 1
    bar_chart_data = [{"age_group": k, "count": v} for k, v in age_groups.items()]

    # Line Chart: Transactions over time
    transactions_over_time = (
        TransactionModel.objects.extra(select={"date": "date(timestamp)"})
        .values("date")
        .annotate(total_amount=models.Sum("amount"))
        .order_by("date")
    )
    line_chart_data = list(transactions_over_time)

    # Scatter Plot: User age vs. performance score
    scatter_plot_data: list[dict[str, Any]] = []
    for pm in PerformanceMetricsModel.objects.select_related("user").all():
        scatter_plot_data.append(
            {"user_name": pm.user.name, "age": pm.user.age, "score": pm.score}
        )

    # Heatmap: Page visits by user
    visit_matrix: dict[str, dict[str, int]] = {}
    for log in VisitLogModel.objects.select_related("user").all():
        user_name = log.user.name
        page = log.page
        if user_name not in visit_matrix:
            visit_matrix[user_name] = {}
        visit_matrix[user_name][page] = visit_matrix[user_name].get(page, 0) + 1

    heatmap_data = []
    for user, pages in visit_matrix.items():
        for page, count in pages.items():
            heatmap_data.append({"user": user, "page": page, "visits": count})

    return JsonResponse(
        {
            "bar_chart": bar_chart_data,
            "line_chart": line_chart_data,
            "scatter_plot": scatter_plot_data,
            "heatmap": heatmap_data,
        }
    )


@login_required
def get_inventory_quantity_data(req: HttpRequest):
    inventory_data = (
        InventoryItemModel.objects.values("name")
        .annotate(total_quantity=models.Sum("quantity"))
        .order_by("name")
    )
    return JsonResponse({"inventory_quantity": list(inventory_data)})


@login_required
def get_orders_by_status_data(req: HttpRequest):
    orders_status_data = (
        OrderModel.objects.values("status")
        .annotate(count=models.Count("status"))
        .order_by("status")
    )
    return JsonResponse({"orders_by_status": list(orders_status_data)})


@login_required
def get_review_ratings_data(req: HttpRequest):
    review_ratings_data = (
        ReviewModel.objects.values("rating")
        .annotate(count=models.Count("rating"))
        .order_by("rating")
    )
    return JsonResponse({"review_ratings": list(review_ratings_data)})


@login_required
def get_notifications_by_read_status_data(req: HttpRequest):
    notifications_status_data = (
        NotificationModel.objects.values("is_read")
        .annotate(count=models.Count("is_read"))
        .order_by("is_read")
    )
    return JsonResponse(
        {"notifications_by_read_status": list(notifications_status_data)}
    )


@login_required
def get_top_visited_pages_data(req: HttpRequest):
    top_pages_data = (
        VisitLogModel.objects.values("page")
        .annotate(visits=models.Count("page"))
        .order_by("-visits")[:10]
    )
    return JsonResponse({"top_visited_pages": list(top_pages_data)})


@login_required
def get_transactions_by_week(req: HttpRequest):
    six_months_ago = timezone.now() - timedelta(days=6 * 30)
    transactions_data = (
        TransactionModel.objects.filter(timestamp__gte=six_months_ago)
        .annotate(week=TruncWeek("timestamp"))
        .values("week")
        .annotate(total_amount=models.Sum("amount"))
        .order_by("week")
    )
    return JsonResponse({"transactions_by_week": list(transactions_data)})


@login_required
def get_orders_by_month(req: HttpRequest):
    two_years_ago = timezone.now() - timedelta(days=2 * 365)
    orders_data = (
        OrderModel.objects.filter(ordered_at__gte=two_years_ago)
        .annotate(month=TruncMonth("ordered_at"))
        .values("month")
        .annotate(total_price=models.Sum("total_price"))
        .order_by("month")
    )
    return JsonResponse({"orders_by_month": list(orders_data)})


@login_required
def get_new_users_over_time(req: HttpRequest):
    users_data = (
        UserModel.objects.annotate(day=TruncDay("user__date_joined"))
        .values("day")
        .annotate(count=models.Count("id"))
        .order_by("day")
    )
    return JsonResponse({"new_users_over_time": list(users_data)})


@login_required
def get_performance_metrics_by_type(req: HttpRequest):
    metrics_data = (
        PerformanceMetricsModel.objects.values("metric_type")
        .annotate(average_score=models.Avg("score"))
        .order_by("metric_type")
    )
    return JsonResponse({"performance_metrics_by_type": list(metrics_data)})


@login_required
def get_inventory_value_by_item(req: HttpRequest):
    inventory_value_data = (
        InventoryItemModel.objects.annotate(
            total_value=models.F("quantity") * models.F("price")
        )
        .values("name", "total_value")
        .order_by("name")
    )
    return JsonResponse({"inventory_value_by_item": list(inventory_value_data)})


@login_required
def get_reviews_by_product(req: HttpRequest):
    reviews_data = (
        ReviewModel.objects.values("product_name")
        .annotate(average_rating=models.Avg("rating"))
        .order_by("product_name")
    )
    return JsonResponse({"reviews_by_product": list(reviews_data)})


@login_required
def get_notifications_by_user(req: HttpRequest):
    notifications_data = (
        NotificationModel.objects.values("user__name")
        .annotate(count=models.Count("id"))
        .order_by("user__name")
    )
    return JsonResponse({"notifications_by_user": list(notifications_data)})


@login_required
def get_daily_visits(req: HttpRequest):
    visits_data = (
        VisitLogModel.objects.annotate(day=TruncDay("visited_at"))
        .values("day")
        .annotate(total_visits=models.Count("id"))
        .order_by("day")
    )
    return JsonResponse({"daily_visits": list(visits_data)})


@login_required
def get_transaction_status_distribution(req: HttpRequest):
    status_data = (
        TransactionModel.objects.values("status")
        .annotate(count=models.Count("id"))
        .order_by("status")
    )
    return JsonResponse({"transaction_status_distribution": list(status_data)})


@login_required
def get_order_price_distribution(req: HttpRequest):
    order_prices = list(OrderModel.objects.values_list("total_price", flat=True))
    return JsonResponse({"order_price_distribution": order_prices})


# ---------- New chart endpoints (10) ----------

@login_required
def get_sales_by_category(req: HttpRequest):
    qs = (
        SalesByCategoryModel.objects.values("category")
        .annotate(total=models.Sum("amount"))
        .order_by("category")
    )
    return JsonResponse({"sales_by_category": list(qs)})


@login_required
def get_clv_by_cohort(req: HttpRequest):
    qs = (
        CustomerLifetimeValueModel.objects.values("cohort")
        .annotate(avg_clv=models.Avg("clv"))
        .order_by("cohort")
    )
    return JsonResponse({"clv_by_cohort": list(qs)})


@login_required
def get_marketing_spend_over_time(req: HttpRequest):
    qs = (
        MarketingSpendModel.objects.annotate(month=TruncMonth("date"))
        .values("month")
        .annotate(total_spend=models.Sum("amount"))
        .order_by("month")
    )
    return JsonResponse({"marketing_spend_over_time": list(qs)})


@login_required
def get_support_tickets_by_status(req: HttpRequest):
    qs = (
        SupportTicketModel.objects.values("status")
        .annotate(count=models.Count("id"))
        .order_by("status")
    )
    return JsonResponse({"support_tickets_by_status": list(qs)})


@login_required
def get_conversion_funnel(req: HttpRequest):
    steps = list(
        ConversionFunnelModel.objects.values("step").annotate(count=models.Sum("count")).order_by("sequence")
    )
    return JsonResponse({"conversion_funnel": steps})


@login_required
def get_avg_session_duration_by_day(req: HttpRequest):
    qs = (
        SessionMetricModel.objects.annotate(day=TruncDay("date"))
        .values("day")
        .annotate(avg_duration=models.Avg("avg_duration_seconds"))
        .order_by("day")
    )
    return JsonResponse({"avg_session_duration_by_day": list(qs)})


@login_required
def get_sales_by_region(req: HttpRequest):
    qs = (
        GeoSalesModel.objects.values("region")
        .annotate(total=models.Sum("amount"))
        .order_by("region")
    )
    return JsonResponse({"sales_by_region": list(qs)})


@login_required
def get_inventory_turnover_by_item(req: HttpRequest):
    qs = (
        InventoryTurnoverModel.objects.values("item_name")
        .annotate(turnover=models.Avg("turnover_ratio"))
        .order_by("item_name")
    )
    return JsonResponse({"inventory_turnover_by_item": list(qs)})


@login_required
def get_refunds_by_month(req: HttpRequest):
    qs = (
        RefundModel.objects.annotate(month=TruncMonth("date"))
        .values("month")
        .annotate(total=models.Sum("amount"))
        .order_by("month")
    )
    return JsonResponse({"refunds_by_month": list(qs)})


@login_required
def get_supplier_performance(req: HttpRequest):
    qs = (
        SupplierPerformanceModel.objects.values("supplier")
        .annotate(avg_score=models.Avg("score"))
        .order_by("supplier")
    )
    return JsonResponse({"supplier_performance": list(qs)})
