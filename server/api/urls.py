from django.urls import path
from . import views

urlpatterns = [
    path('note/', views.getNotes),
    path('note/post/', views.postNote),
    path('note/<int:pk>', views.editNote),
    path('register-user/', views.registerUser),
    path("user/profile/", views.get_user_profile),
]