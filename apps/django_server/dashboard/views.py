import json
import logging
from typing import Any, Dict

from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.http import HttpRequest, JsonResponse
from django.utils.timezone import now
from django.views.decorators.csrf import csrf_exempt

from .models import UserModel
from .validators import UserSignupRawValidator

logger = logging.getLogger(__name__)


@csrf_exempt
def signup_view(request: HttpRequest):
    logger.info(f"Signup view initiated. Content-Type: {request.content_type}")

    if request.content_type == "application/json":
        try:
            data = json.loads(request.body)
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)
    else:
        data = request.POST.dict()

    validator = UserSignupRawValidator(data=data)
    if validator.is_valid():
        validated_data: Dict[str, Any] = validator.validated_data  # type: ignore
        name: str = validated_data.get("name", "")
        age: int = validated_data.get("age", 0)
        about: str = validated_data.get("about", "")
        dob: str = validated_data.get("dob", "")

        if not all([name, age, about, dob]):
            return JsonResponse({"error": "Missing required fields"}, status=400)

        logger.info(f"Attempting to create user: {name}")
        try:
            user: User = User.objects.create_user(
                username=name, password="defaultpassword"
            )
            logger.info(f"User {name} created successfully.")
        except Exception as e:
            logger.error(f"Error creating user {name}: {e}", exc_info=True)
            return JsonResponse({"error": str(e)}, status=400)

        try:
            UserModel.objects.create(
                user=user, name=name, age=age, about=about, dob=dob
            )
            logger.info(f"UserModel for {name} created successfully.")
        except Exception as e:
            logger.error(f"Error creating UserModel for {name}: {e}", exc_info=True)
            return JsonResponse({"error": str(e)}, status=400)

        logger.info(f"Attempting to authenticate user: {name}")
        user_auth = authenticate(request, username=name, password="defaultpassword")
        if user_auth:
            login(request, user_auth)
            request.session.save()  # Ensure session is persisted

            logger.info(
                f"User {name} authenticated and logged in successfully. "
                f"Session key: {request.session.session_key} at {now()}"
            )
            res = JsonResponse(
                {
                    "success": True,
                    "message": "Signup successful",
                    "user_id": user.pk,
                }
            )
            logger.info(f"Response Set-Cookie header: {res.cookies}")

            return res

        logger.warning(f"Authentication failed for user: {name}")
        return JsonResponse({"error": "Authentication failed"}, status=401)

    logger.error(f"Signup validation failed. Errors: {validator.errors}")
    return JsonResponse({"error": validator.errors}, status=400)


def check_auth(request: HttpRequest):
    # Log all cookies Django received
    logger.info(f"Incoming cookies: {request.COOKIES}")

    # Log which user Django thinks this request belongs to
    logger.info(
        f"Request user: {request.user} (authenticated={request.user.is_authenticated})"
    )

    if request.method == "GET" and request.user.is_authenticated:
        return JsonResponse({"authenticated": True, "user": request.user.username})
    else:
        return JsonResponse({"authenticated": False})

# Chart and card endpoints have been moved to `charts_view.py` and `card_view.py`.
# They are re-exported below to preserve imports and URLs.


# ---------------------------------------------------------------------------
# NOTE: Views split
# Chart and card endpoints have been moved to `charts_view.py` and `card_view.py`.
# We re-export them here to preserve existing imports and URL routing.
# ---------------------------------------------------------------------------
from .card_view import *  # noqa: F401,F403
from .charts_view import *  # noqa: F401,F403
