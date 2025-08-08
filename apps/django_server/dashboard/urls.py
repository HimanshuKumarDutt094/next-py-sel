from django.urls import path
from . import views


urlpatterns = [path("/userData", views.get_all_users)]
