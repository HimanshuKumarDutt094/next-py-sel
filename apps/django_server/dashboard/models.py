from django.db import models
from django.contrib.auth.models import User


class UserModel(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    image = models.ImageField(upload_to="users/", blank=True, null=True)
    age = models.IntegerField()
    about = models.TextField(blank=True)
    dob = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class TransactionModel(models.Model):
    user = models.ForeignKey(UserModel, on_delete=models.CASCADE)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    timestamp = models.DateTimeField(auto_now_add=True)
    status = models.CharField(
        max_length=20,
        choices=[("success", "Success"), ("pending", "Pending"), ("failed", "Failed")],
    )

    def __str__(self):
        return f"{self.user.name} - {self.amount}"


class OrderModel(models.Model):
    user = models.ForeignKey(UserModel, on_delete=models.CASCADE)
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    ordered_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(
        max_length=20,
        choices=[
            ("processing", "Processing"),
            ("shipped", "Shipped"),
            ("delivered", "Delivered"),
            ("cancelled", "Cancelled"),
        ],
    )
    transaction = models.ForeignKey(
        TransactionModel, on_delete=models.SET_NULL, null=True, blank=True
    )

    def __str__(self):
        return f"Order #{self.id} by {self.user.name}"


class VisitLogModel(models.Model):
    user = models.ForeignKey(UserModel, on_delete=models.CASCADE)
    visited_at = models.DateTimeField(auto_now_add=True)
    page = models.CharField(max_length=255)

    def __str__(self):
        return f"{self.user.name} visited {self.page} at {self.visited_at}"


class NotificationModel(models.Model):
    user = models.ForeignKey(UserModel, on_delete=models.CASCADE)
    title = models.CharField(max_length=255)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Notification to {self.user.name}"


class InventoryItemModel(models.Model):
    name = models.CharField(max_length=255)
    quantity = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name


class PerformanceMetricsModel(models.Model):
    user = models.ForeignKey(UserModel, on_delete=models.CASCADE)
    score = models.FloatField()
    date = models.DateField()
    metric_type = models.CharField(
        max_length=100,
        choices=[
            ("efficiency", "Efficiency"),
            ("accuracy", "Accuracy"),
            ("engagement", "Engagement"),
        ],
    )

    def __str__(self):
        return f"{self.user.name} - {self.metric_type} on {self.date}"


class ReviewModel(models.Model):
    user = models.ForeignKey(UserModel, on_delete=models.CASCADE)
    rating = models.IntegerField()
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    product_name = models.CharField(max_length=255)

    def __str__(self):
        return f"Review by {self.user.name} - {self.product_name}"
