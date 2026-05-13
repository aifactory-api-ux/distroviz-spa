import pytest
import re
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent.parent
TYPES_FILE = BACKEND_DIR / 'src' / 'types' / 'index.d.ts'
sys.path.insert(0, str(BACKEND_DIR))

class TestTypeDefinitions:

    def test_order_interface_matches_spec(self):
        content = TYPES_FILE.read_text()

        assert 'interface Order' in content, "Order interface should be defined"

        order_interface = re.search(r'interface Order\s*\{([^}]+)\}', content, re.DOTALL)
        assert order_interface, "Order interface not found"

        fields = order_interface.group(1)

        assert re.search(r'id\s*:\s*number', fields), "id field should be number"
        assert re.search(r'plant\s*:\s*string', fields), "plant field should be string"
        assert re.search(r'destination_center\s*:\s*string', fields), "destination_center field should be string"
        assert re.search(r'quantity\s*:\s*number', fields), "quantity field should be number"
        assert re.search(r'status\s*:\s*OrderStatus', fields), "status field should be OrderStatus type"
        assert re.search(r'dispatch_date\s*:\s*string', fields), "dispatch_date field should be string"

        delivery_date_match = re.search(r'delivery_date\??\s*:\s*(string \| null|\| null)', fields)
        assert delivery_date_match, "delivery_date field should be optional string or null"

        assert re.search(r'created_at\s*:\s*string', fields), "created_at field should be string"
        assert re.search(r'updated_at\s*:\s*string', fields), "updated_at field should be string"

    def test_order_status_enum_values_match_spec(self):
        content = TYPES_FILE.read_text()

        assert "type OrderStatus" in content or "OrderStatus" in content, "OrderStatus should be defined"

        status_type = re.search(r"type OrderStatus\s*=\s*'([^']+)'(\s*\|\s*'([^']+)')+", content)
        if not status_type:
            status_type = re.search(r"type OrderStatus\s*=\s*([^;]+);", content)

        if status_type:
            type_str = status_type.group(0)
            assert "'delivered'" in type_str, "delivered should be in OrderStatus"
            assert "'in_transit'" in type_str, "in_transit should be in OrderStatus"
            assert "'pending'" in type_str, "pending should be in OrderStatus"
            assert "'cancelled'" in type_str, "cancelled should be in OrderStatus"

    def test_api_error_interface_matches_spec(self):
        content = TYPES_FILE.read_text()

        assert 'interface ApiError' in content, "ApiError interface should be defined"

        api_error_interface = re.search(r'interface ApiError\s*\{([^}]+)\}', content, re.DOTALL)
        assert api_error_interface, "ApiError interface not found"

        fields = api_error_interface.group(1)
        assert re.search(r'detail\s*:\s*string', fields), "detail field should be string type"

    def test_kpi_metrics_interface_fields_and_types(self):
        content = TYPES_FILE.read_text()

        assert 'interface KpiMetrics' in content, "KpiMetrics interface should be defined"

        kpi_interface = re.search(r'interface KpiMetrics\s*\{([^}]+)\}', content, re.DOTALL)
        assert kpi_interface, "KpiMetrics interface not found"

        fields = kpi_interface.group(1)

        assert re.search(r'dispatched_units\s*:\s*number', fields), "dispatched_units should be number"
        assert re.search(r'completed_orders\s*:\s*number', fields), "completed_orders should be number"
        assert re.search(r'avg_lead_time_days\s*:\s*number', fields), "avg_lead_time_days should be number"
        assert re.search(r'fulfillment_rate\s*:\s*number', fields), "fulfillment_rate should be number"
        assert re.search(r'dispatched_units_delta\s*:\s*number', fields), "dispatched_units_delta should be number"
        assert re.search(r'completed_orders_delta\s*:\s*number', fields), "completed_orders_delta should be number"
        assert re.search(r'avg_lead_time_delta\s*:\s*number', fields), "avg_lead_time_delta should be number"
        assert re.search(r'fulfillment_rate_delta\s*:\s*number', fields), "fulfillment_rate_delta should be number"

    def test_distribution_center_interface_fields_and_types(self):
        content = TYPES_FILE.read_text()

        assert 'interface DistributionCenter' in content, "DistributionCenter interface should be defined"

        dc_interface = re.search(r'interface DistributionCenter\s*\{([^}]+)\}', content, re.DOTALL)
        assert dc_interface, "DistributionCenter interface not found"

        fields = dc_interface.group(1)

        assert re.search(r'id\s*:\s*number', fields), "id field should be number"
        assert re.search(r'name\s*:\s*string', fields), "name field should be string"
        assert re.search(r'plant\s*:\s*string', fields), "plant field should be string"