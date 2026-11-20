from django.contrib import admin

# Register your models here.
from marketing.models import EmailSubscribers, StockNotification

admin.site.register(EmailSubscribers)
admin.site.register(StockNotification)
