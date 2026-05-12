import django_filters
from .models import Service

class ServiceFilter(django_filters.FilterSet):
    search = django_filters.CharFilter(method="filter_search")
    category = django_filters.CharFilter(field_name="category", lookup_expr="iexact")
    
    def filter_search(self, queryset, name, value):
        return queryset.filter(name__icontains=value)
    class Meta:
        model = Service
        fields = ["category", "search"]