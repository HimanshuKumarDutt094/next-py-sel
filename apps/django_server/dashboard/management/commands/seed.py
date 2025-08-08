import logging
import random
from datetime import date, timedelta
from decimal import Decimal

from dashboard.models import (
    InventoryItemModel,
    NotificationModel,
    OrderModel,
    PerformanceMetricsModel,
    ReviewModel,
    TransactionModel,
    UserModel,
    VisitLogModel,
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
from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from django.utils import timezone
from faker import Faker

logger = logging.getLogger(__name__)


def random_datetime_within_years(years=2):
    end = timezone.now()
    start = end - timedelta(days=365 * years)
    return start + timedelta(
        seconds=random.randint(0, int((end - start).total_seconds()))
    )


class Command(BaseCommand):
    help = "Seed database with deterministic fake data"

    def handle(self, *args, **kwargs):
        # Make fake data deterministic
        SEED = 12345
        random.seed(SEED)
        Faker.seed(SEED)
        faker = Faker()

        logger.info("Clearing old data...")
        self.clear_data()

        logger.info("Seeding data...")

        try:
            # Inventory items (shared across users)
            inventory_items = self.create_inventory_items(faker, 100)
            logger.info("✅ Inventory items seeded successfully.")
        except Exception as e:
            logger.error(f"❌ Failed to seed inventory items: {e}")
            return

        try:
            # Users and related models
            num_users = 100
            users = []
            for i in range(num_users):
                users.append(self.create_user_with_profile(faker))
                if (i + 1) % 100 == 0:
                    logger.info(f"✅ Seeded {i + 1} users.")
            logger.info(f"✅ Seeded {num_users} users in total.")
        except Exception as e:
            logger.error(f"❌ Failed to seed users: {e}")
            return

        # Related data for each user
        for user_profile in users:
            try:
                self.create_transactions_and_orders(faker, user_profile)
                logger.info(
                    f"✅ Transactions and orders seeded for user {user_profile.name}."
                )
            except Exception as e:
                logger.error(
                    "❌ Failed to seed transactions and orders for user "
                    f"{user_profile.name}: {e}"
                )

            try:
                self.create_visit_logs(faker, user_profile)
                logger.info(f"✅ Visit logs seeded for user {user_profile.name}.")
            except Exception as e:
                logger.error(
                    f"❌ Failed to seed visit logs for user {user_profile.name}: {e}"
                )

            try:
                self.create_notifications(faker, user_profile)
                logger.info(f"✅ Notifications seeded for user {user_profile.name}.")
            except Exception as e:
                logger.error(
                    f"❌ Failed to seed notifications for user {user_profile.name}: {e}"
                )

            try:
                self.create_performance_metrics(faker, user_profile)
                logger.info(
                    f"✅ Performance metrics seeded for user {user_profile.name}."
                )
            except Exception as e:
                logger.error(
                    f"❌ Failed to seed performance metrics for user {user_profile.name}: {e}"
                )

            try:
                self.create_reviews(faker, user_profile, inventory_items)
                logger.info(f"✅ Reviews seeded for user {user_profile.name}.")
            except Exception as e:
                logger.error(
                    f"❌ Failed to seed reviews for user {user_profile.name}: {e}"
                )

        logger.info(
            f"✅ Seeding process completed for {num_users} users and related data."
        )

        # Global/aggregate datasets for new charts
        try:
            self.create_sales_by_category(faker)
            logger.info("✅ Sales by category seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed sales by category: {e}")

        try:
            self.create_clv_by_cohort(faker)
            logger.info("✅ CLV by cohort seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed CLV by cohort: {e}")

        try:
            self.create_marketing_spend(faker)
            logger.info("✅ Marketing spend seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed marketing spend: {e}")

        try:
            self.create_support_tickets()
            logger.info("✅ Support tickets seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed support tickets: {e}")

        try:
            self.create_conversion_funnel()
            logger.info("✅ Conversion funnel seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed conversion funnel: {e}")

        try:
            self.create_session_metrics()
            logger.info("✅ Session metrics seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed session metrics: {e}")

        try:
            self.create_geo_sales(faker)
            logger.info("✅ Geo sales seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed geo sales: {e}")

        try:
            self.create_inventory_turnover(faker, inventory_items)
            logger.info("✅ Inventory turnover seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed inventory turnover: {e}")

        try:
            self.create_refunds()
            logger.info("✅ Refunds seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed refunds: {e}")

        try:
            self.create_supplier_performance(faker)
            logger.info("✅ Supplier performance seeded.")
        except Exception as e:
            logger.error(f"❌ Failed to seed supplier performance: {e}")

    # ----------------------------
    # DATA CREATION HELPERS
    # ----------------------------
    def clear_data(self):
        models = [
            SupplierPerformanceModel,
            RefundModel,
            InventoryTurnoverModel,
            GeoSalesModel,
            SessionMetricModel,
            ConversionFunnelModel,
            SupportTicketModel,
            MarketingSpendModel,
            CustomerLifetimeValueModel,
            SalesByCategoryModel,
            ReviewModel,
            PerformanceMetricsModel,
            NotificationModel,
            VisitLogModel,
            OrderModel,
            TransactionModel,
            UserModel,
            InventoryItemModel,
            User,
        ]
        for m in models:
            try:
                m.objects.all().delete()
                logger.info(f"✅ Cleared data for {m.__name__}.")
            except Exception as e:
                logger.error(f"❌ Failed to clear data for {m.__name__}: {e}")

    def create_inventory_items(self, faker, count):
        items = []
        for _ in range(count):
            item = InventoryItemModel.objects.create(
                name=f"Product {faker.word().capitalize()}",
                quantity=random.randint(1, 500),
                price=Decimal(random.uniform(10, 500)).quantize(Decimal("0.01")),
            )
            items.append(item)
        return items

    def create_user_with_profile(self, faker):
        username = faker.user_name()
        # Create auth user
        auth_user = User.objects.create_user(
            username=username, email=faker.email(), password="password123"
        )

        # Randomize date_joined for the auth user
        auth_user.date_joined = random_datetime_within_years(2)
        auth_user.save(update_fields=["date_joined"])

        # Create profile
        profile = UserModel.objects.create(
            user=auth_user,
            name=faker.name(),
            image=None,
            age=random.randint(18, 80),
            about=faker.text(max_nb_chars=200),
            dob=faker.date_of_birth(minimum_age=18, maximum_age=80),
        )
        return profile

    def create_transactions_and_orders(self, faker, profile):
        transactions = []
        for _ in range(random.randint(1, 10)):
            tx = TransactionModel.objects.create(
                user=profile,
                amount=Decimal(random.uniform(10, 1000)).quantize(Decimal("0.01")),
                status=random.choice(["success", "pending", "failed"]),
            )
            # Overwrite auto_now_add field
            tx.timestamp = random_datetime_within_years()
            tx.save(update_fields=["timestamp"])
            transactions.append(tx)

        for _ in range(random.randint(1, 5)):
            tx_link = random.choice(transactions) if transactions else None
            order = OrderModel.objects.create(
                user=profile,
                total_price=Decimal(random.uniform(20, 2000)).quantize(Decimal("0.01")),
                status=random.choice(
                    ["processing", "shipped", "delivered", "cancelled"]
                ),
                transaction=tx_link,
            )
            order.ordered_at = random_datetime_within_years()
            order.save(update_fields=["ordered_at"])

    def create_visit_logs(self, faker, profile):
        for _ in range(random.randint(1, 20)):
            log = VisitLogModel.objects.create(
                user=profile,
                page=faker.uri_path(),
            )
            log.visited_at = random_datetime_within_years()
            log.save(update_fields=["visited_at"])

    def create_notifications(self, faker, profile):
        for _ in range(random.randint(1, 10)):
            notif = NotificationModel.objects.create(
                user=profile,
                title=faker.sentence(nb_words=6),
                message=faker.text(max_nb_chars=300),
                is_read=random.choice([True, False]),
            )
            notif.created_at = random_datetime_within_years()
            notif.save(update_fields=["created_at"])

    def create_reviews(self, faker, profile, inventory_items):
        for _ in range(random.randint(1, 5)):
            item = random.choice(inventory_items)
            review = ReviewModel.objects.create(
                user=profile,
                rating=random.randint(1, 5),
                comment=faker.text(max_nb_chars=200),
                product_name=item.name,
            )
            review.created_at = random_datetime_within_years()
            review.save(update_fields=["created_at"])

    def create_performance_metrics(self, faker, profile):
        end_date = date.today()
        start_date = end_date - timedelta(days=6 * 30)  # Approximately 6 months
        for _ in range(random.randint(1, 12)):
            random_date = start_date + timedelta(
                days=random.randint(0, (end_date - start_date).days)
            )
            PerformanceMetricsModel.objects.create(
                user=profile,
                score=round(random.uniform(0, 100), 2),
                date=random_date,
                metric_type=random.choice(["efficiency", "accuracy", "engagement"]),
            )

    # ----------------------------
    # NEW DATA CREATORS (global)
    # ----------------------------
    def create_sales_by_category(self, faker):
        categories = ["Electronics", "Apparel", "Home", "Beauty", "Sports"]
        end_date = date.today()
        start_date = end_date - timedelta(days=365)
        for d in range((end_date - start_date).days + 1):
            day = start_date + timedelta(days=d)
            for cat in categories:
                if random.random() < 0.3:
                    SalesByCategoryModel.objects.create(
                        category=cat,
                        amount=Decimal(random.uniform(100, 5000)).quantize(Decimal("0.01")),
                        date=day,
                    )

    def create_clv_by_cohort(self, faker):
        # last 12 cohorts by month
        today = date.today()
        for i in range(12):
            month = (today.month - i - 1) % 12 + 1
            year = today.year - ((today.month - i - 1) // 12)
            cohort = f"{year:04d}-{month:02d}"
            CustomerLifetimeValueModel.objects.create(
                cohort=cohort,
                clv=Decimal(random.uniform(100, 1500)).quantize(Decimal("0.01")),
            )

    def create_marketing_spend(self, faker):
        channels = ["Search", "Social", "Email", "Display", "Affiliate"]
        end_date = date.today()
        start_date = end_date - timedelta(days=365)
        for d in range((end_date - start_date).days + 1):
            day = start_date + timedelta(days=d)
            for ch in channels:
                if random.random() < 0.2:
                    MarketingSpendModel.objects.create(
                        channel=ch,
                        amount=Decimal(random.uniform(50, 2000)).quantize(Decimal("0.01")),
                        date=day,
                    )

    def create_support_tickets(self):
        for _ in range(500):
            SupportTicketModel.objects.create(
                status=random.choice(["open", "in_progress", "resolved", "closed"])
            )

    def create_conversion_funnel(self):
        steps = [
            (1, "Visited"),
            (2, "Viewed Product"),
            (3, "Added to Cart"),
            (4, "Checkout"),
            (5, "Purchased"),
        ]
        # single snapshot funnel
        base = 10000
        for seq, name in steps:
            count = int(base * (0.6 ** (seq - 1)))
            ConversionFunnelModel.objects.create(sequence=seq, step=name, count=count)

    def create_session_metrics(self):
        end_date = date.today()
        start_date = end_date - timedelta(days=180)
        for d in range((end_date - start_date).days + 1):
            day = start_date + timedelta(days=d)
            SessionMetricModel.objects.create(
                date=day, avg_duration_seconds=random.randint(60, 600)
            )

    def create_geo_sales(self, faker):
        regions = ["North", "South", "East", "West", "EMEA", "APAC", "LATAM"]
        end_date = date.today()
        start_date = end_date - timedelta(days=365)
        for d in range((end_date - start_date).days + 1):
            day = start_date + timedelta(days=d)
            for r in regions:
                if random.random() < 0.25:
                    GeoSalesModel.objects.create(
                        region=r,
                        amount=Decimal(random.uniform(200, 8000)).quantize(Decimal("0.01")),
                        date=day,
                    )

    def create_inventory_turnover(self, faker, inventory_items):
        end_date = date.today()
        start_date = end_date - timedelta(days=180)
        for item in inventory_items:
            for d in range((end_date - start_date).days + 1):
                day = start_date + timedelta(days=d)
                if random.random() < 0.15:
                    InventoryTurnoverModel.objects.create(
                        item_name=item.name,
                        turnover_ratio=round(random.uniform(0.1, 5.0), 2),
                        date=day,
                    )

    def create_refunds(self):
        end_date = date.today()
        start_date = end_date - timedelta(days=365)
        for d in range((end_date - start_date).days + 1):
            day = start_date + timedelta(days=d)
            if random.random() < 0.1:
                RefundModel.objects.create(
                    amount=Decimal(random.uniform(10, 500)).quantize(Decimal("0.01")),
                    date=day,
                )

    def create_supplier_performance(self, faker):
        suppliers = [f"Supplier {i}" for i in range(1, 21)]
        for s in suppliers:
            SupplierPerformanceModel.objects.create(
                supplier=s, score=round(random.uniform(60, 100), 2)
            )
