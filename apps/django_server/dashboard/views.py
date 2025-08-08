from django.http import HttpRequest, HttpResponse

# Create your views here.


def get_all_users(request: HttpRequest):
    return HttpResponse("Hello world")
