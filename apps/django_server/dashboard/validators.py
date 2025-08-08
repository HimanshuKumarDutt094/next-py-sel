import logging
from datetime import date

from rest_framework import serializers

logger = logging.getLogger(__name__)


class UserSignupRawValidator(serializers.Serializer):
    name = serializers.CharField(max_length=100)
    age = serializers.IntegerField()
    about = serializers.CharField(required=False, allow_blank=True)
    dob = serializers.DateField()

    def validate_age(self, value):
        logger.info(f"Validating age: {value}")
        if value <= 0:
            logger.warning("Age validation failed: Age must be a positive number.")
            raise serializers.ValidationError("Age must be a positive number.")
        logger.info("Age validation successful.")
        return value

    def validate(self, attrs):
        logger.info(f"Starting full validation for data: {attrs}")
        today = date.today()
        age = attrs["age"]
        dob: date = attrs["dob"]
        calculated_age = (
            today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))
        )
        logger.info(f"Calculated age based on DOB: {calculated_age}")

        # Example: custom cross-field validation
        if attrs["age"] < 18:
            logger.warning(
                "Full validation failed: User must be at least 18 years old."
            )
            raise serializers.ValidationError("User must be at least 18 years old.")
        if len(attrs["name"]) <= 3:
            logger.warning(
                "Full validation failed: Name must be at least 3 characters long."
            )
            raise serializers.ValidationError("Name must be atleast 3 character long")
        if calculated_age != age:
            logger.warning("Full validation failed: Age doesn't match DOB.")
            raise serializers.ValidationError("Age desnt match dob")
        logger.info("Full validation successful.")
        return attrs
