from django.urls import path
from rest_framework import urlpatterns
from .views import ListEventsView

urlpatterns = [
    path("", ListEventsView.as_view()),
]