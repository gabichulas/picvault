from django.urls import path
from .views import ClaimView, MyPhotosView, RegisterView

urlpatterns = [
    path('register/', RegisterView.as_view()),
    path('<int:person_id>/claim/', ClaimView.as_view()),
    path('me/photos/', MyPhotosView.as_view()),
]