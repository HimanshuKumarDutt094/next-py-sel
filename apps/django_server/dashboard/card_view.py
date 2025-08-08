import logging
from typing import Any, Dict

from django.contrib.auth.decorators import login_required
from django.db import models
from django.http import HttpRequest, JsonResponse

from .models import (
    InventoryItemModel,
    NotificationModel,
    OrderModel,
    PerformanceMetricsModel,
    ReviewModel,
    TransactionModel,
    UserModel,
    VisitLogModel,
)

logger = logging.getLogger(__name__)


# ---------- Data list endpoints (cards may rely on these) ----------

@login_required
def get_all_users(req: HttpRequest):
    users = list(UserModel.objects.values())
    return JsonResponse({"users": users})


@login_required
def get_all_transactions(req: HttpRequest):
    transactions = list(TransactionModel.objects.values())
    return JsonResponse({"transactions": transactions})


@login_required
def get_all_orders(req: HttpRequest):
    orders = list(OrderModel.objects.values())
    return JsonResponse({"orders": orders})


@login_required
def get_all_visit_logs(req: HttpRequest):
    visit_logs = list(VisitLogModel.objects.values())
    return JsonResponse({"visit_logs": visit_logs})


@login_required
def get_all_notifications(req: HttpRequest):
    notifications = list(NotificationModel.objects.values())
    return JsonResponse({"notifications": notifications})


@login_required
def get_all_inventory_items(req: HttpRequest):
    inventory_items = list(InventoryItemModel.objects.values())
    return JsonResponse({"inventory_items": inventory_items})


@login_required
def get_all_performance_metrics(req: HttpRequest):
    performance_metrics = list(PerformanceMetricsModel.objects.values())
    return JsonResponse({"performance_metrics": performance_metrics})


@login_required
def get_all_reviews(req: HttpRequest):
    reviews = list(ReviewModel.objects.values())
    return JsonResponse({"reviews": reviews})


# ---------- Dashboard summary (cards) ----------

@login_required
def get_dashboard_summary_data(req: HttpRequest):
    total_revenue = float(
        TransactionModel.objects.aggregate(total=models.Sum("amount"))["total"] or 0
    )

    average_order_value = float(
        OrderModel.objects.aggregate(avg=models.Avg("total_price"))["avg"] or 0
    )

    latest_transaction = TransactionModel.objects.order_by("-timestamp").first()
    latest_transaction_data = (
        {
            "amount": float(latest_transaction.amount),
            "timestamp": latest_transaction.timestamp.isoformat(),
            "status": latest_transaction.status,
        }
        if latest_transaction
        else None
    )

    most_active_user = (
        TransactionModel.objects.values("user__name")
        .annotate(transaction_count=models.Count("user"))
        .order_by("-transaction_count")
        .first()
    )

    least_stocked_item = InventoryItemModel.objects.order_by("quantity").first()
    least_stocked_item_data = (
        {
            "name": least_stocked_item.name,
            "quantity": int(least_stocked_item.quantity),
        }
        if least_stocked_item
        else None
    )

    most_recent_review = ReviewModel.objects.order_by("-created_at").first()
    most_recent_review_data = (
        {
            "rating": int(most_recent_review.rating),
            "comment": most_recent_review.comment,
            "product_name": most_recent_review.product_name,
        }
        if most_recent_review
        else None
    )

    return JsonResponse(
        {
            "total_revenue": total_revenue,
            "average_order_value": average_order_value,
            "latest_transaction": latest_transaction_data,
            "most_active_user": most_active_user,
            "least_stocked_item": least_stocked_item_data,
            "most_recent_review": most_recent_review_data,
        }
    )
